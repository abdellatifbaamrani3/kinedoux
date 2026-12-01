"""Visit tracking must never crash a visit or lose an order, and test traffic must stay out of the ad pixels."""

import uuid

import pytest

API = "/api/v1"
UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)"


def _ids() -> tuple[str, str]:
    return uuid.uuid4().hex, uuid.uuid4().hex


def _order(phone: str, **tracking) -> dict:
    return {
        "customer_name": "هند — الرباط",
        "customer_phone": phone,
        "items": [{"product_slug": "kenidoux-palma", "offer_id": "palma-1", "quantity": 1}],
        "event_id": f"evt_purchase_{uuid.uuid4()}",
        "tracking": tracking,
    }


# ----------------------------------------------------------------------------- simultaneous first events
@pytest.mark.parametrize("model_name", ["Visitor", "StoreSession"])
def test_two_first_events_at_the_same_moment_are_both_stored(client, model_name):
    from sqlalchemy import select

    from app.database import SessionLocal
    from app.models import analytics
    from app.services import store_track

    model = getattr(analytics, model_name)
    visitor, session = _ids()

    def body(event: str) -> dict:
        return {"visitor_id": visitor, "session_id": session, "event": event, "event_id": uuid.uuid4().hex, "path": "/x"}

    other_result = []
    with SessionLocal() as db:
        real_get = db.get

        def get_then_lose_the_race(cls, key, **kw):
            row = real_get(cls, key, **kw)
            if cls is model and row is None and not other_result:
                db.rollback()  # release any lock so the other request can commit first
                with SessionLocal() as other:
                    other_result.append(store_track.record_visit(other, body("page_view"), UA, "MA", None, "1.1.1.1"))
            return row

        db.get = get_then_lose_the_race
        result = store_track.record_visit(db, body("product_view"), UA, "MA", None, "1.1.1.1")

    assert other_result == ["stored"]
    assert result == "stored"
    with SessionLocal() as db:
        names = set(db.scalars(select(analytics.StoreEvent.name).where(analytics.StoreEvent.visitor_id == visitor)))
    assert names == {"page_view", "product_view"}


def test_order_is_saved_when_visit_tracking_hits_a_database_error(client, monkeypatch):
    from sqlalchemy import insert

    from app.database import SessionLocal
    from app.models.analytics import Visitor
    from app.models.order import Order
    from app.services import order_service

    taken, session = _ids()
    with SessionLocal() as db:
        db.add(Visitor(id=taken))
        db.commit()

    attempts = []

    def broken_attach(db, order, tracking):
        attempts.append(order.order_number)
        order.utm_term = "half-written"
        db.flush()
        db.execute(insert(Visitor).values(id=taken))  # a real duplicate-key error inside the order transaction

    monkeypatch.setattr(order_service, "attach_order", broken_attach)
    payload = _order("0691000201", visitor_id=taken, session_id=session, utm_content="amine_ai")
    created = client.post(f"{API}/orders", json=payload)
    assert created.status_code == 201, created.text
    assert created.json()["total_mad"] == 287
    assert attempts == [created.json()["order_number"]]

    with SessionLocal() as db:
        saved = db.get(Order, uuid.UUID(created.json()["id"]))
        assert saved is not None and len(saved.order_items) == 1
        assert saved.utm_content == "amine_ai"
        assert saved.utm_term is None  # only the failed tracking part was undone


# ----------------------------------------------------------------------------- odd tracking values
def _saved_order(client, body: dict):
    from app.database import SessionLocal
    from app.models.order import Order

    r = client.post(f"{API}/orders", json=body)
    assert r.status_code == 201, r.text
    assert r.json()["total_mad"] == 287
    with SessionLocal() as db:
        return db.get(Order, uuid.UUID(r.json()["id"]))


LONG_URL = "https://kinedoux.com/products/kenidoux-palma?fbclid=" + "a" * 3000


@pytest.mark.parametrize(
    "field,sent,saved",
    [
        # Labels and links still make sense when shortened.
        ("utm_source", "s" * 101, "s" * 100),
        ("utm_medium", "m" * 500, "m" * 100),
        ("utm_campaign", "c" * 151, "c" * 150),
        ("utm_content", "ح" * 400, "ح" * 150),
        ("utm_term", "t" * 151, "t" * 150),
        ("page_url", LONG_URL, LONG_URL[:1000]),
        # A shortened ad id points at nothing, so an id that does not fit is left out.
        ("fbp", "f" * 2049, None),
        ("fbc", "fb.1.1." + "A" * 2048, None),
        ("ttp", "p" * 256, None),
        ("ttclid", "k" * 256, None),
        ("sc_cookie1", "k" * 256, None),
        ("sc_click_id", "k" * 256, None),
        # Values at the limit are kept exactly.
        ("utm_source", "s" * 100, "s" * 100),
        ("utm_campaign", "c" * 150, "c" * 150),
        ("fbc", "fb.1.1." + "A" * 2041, "fb.1.1." + "A" * 2041),
        ("ttclid", "k" * 255, "k" * 255),
        # Spaces: labels are trimmed as before, Meta ids are never changed.
        ("utm_source", "  facebook  ", "facebook"),
        ("fbc", " fb.1.1.AbC ", " fb.1.1.AbC "),
        # Text the database cannot store: half an emoji, and a null character.
        ("utm_content", "promo \ud83d", "promo"),
        ("utm_content", "pro\x00mo", "promo"),
        ("fbc", "fb.1.1.Ab\x00C", None),
        ("ttclid", "abc\ud83d", None),
        # Not text.
        ("utm_source", 12345, None),
        ("fbc", {"a": 1}, None),
        ("page_url", ["x"], None),
    ],
)
def test_odd_tracking_values_never_lose_the_order(client, field, sent, saved):
    import json

    body = _order("0691000205", **{field: sent})
    # Sent as raw JSON, the same way a browser writes half an emoji.
    r = client.post(f"{API}/orders", content=json.dumps(body), headers={"content-type": "application/json"})
    assert r.status_code == 201, r.text
    assert r.json()["total_mad"] == 287

    from app.database import SessionLocal
    from app.models.order import Order

    with SessionLocal() as db:
        order = db.get(Order, uuid.UUID(r.json()["id"]))
        assert getattr(order, field) == saved
        assert order.event_id == body["event_id"]


@pytest.mark.parametrize("field", ["visitor_id", "session_id"])
def test_a_visit_id_that_is_too_long_is_left_out(client, field):
    visitor, session = _ids()
    order = _saved_order(client, _order("0691000206", **{"visitor_id": visitor, "session_id": session, field: "a" * 65}))
    assert order.visitor_id is None and order.analytics_session_id is None


@pytest.mark.parametrize("tracking", [None, [], "text", 5])
def test_an_order_without_usable_tracking_is_saved(client, tracking):
    order = _saved_order(client, {**_order("0691000207"), "tracking": tracking})
    assert order.page_url is None and order.utm_source is None


def test_one_odd_value_keeps_the_rest_of_the_tracking(client):
    visitor, session = _ids()
    order = _saved_order(
        client,
        _order(
            "0691000208",
            utm_source="meta",
            utm_campaign="palma_test_2",
            fbc="fb.1.1.AbC",
            ttclid="k" * 900,
            page_url=LONG_URL,
            visitor_id=visitor,
            session_id=session,
        ),
    )
    assert (order.utm_source, order.utm_campaign, order.fbc, order.ttclid) == ("meta", "palma_test_2", "fb.1.1.AbC", None)
    assert (order.visitor_id, order.analytics_session_id) == (visitor, session)


@pytest.mark.parametrize("host,expected", [("https://kinedoux.com", True), ("http://localhost:3000", False)])
def test_a_shortened_page_url_still_decides_if_purchase_is_sent(client, monkeypatch, host, expected):
    from app.database import SessionLocal
    from app.schemas.order import OrderCreate
    from app.services import capi_service, order_service

    monkeypatch.setattr(capi_service, "capi_enabled", lambda: True)
    payload = OrderCreate(**_order("0691000209", page_url=f"{host}/products/kenidoux-palma?x=" + "a" * 3000))
    with SessionLocal() as db:
        order, _ = order_service.create_order(db, payload, "1.1.1.1", UA)
        assert len(order.page_url) == 1000
        assert order_service.finalize_order(db, order.id, accepted=False).send_capi is expected


def test_customer_and_product_checks_are_still_strict(client):
    long_tracking = {"utm_source": "s" * 500, "page_url": LONG_URL}
    good = _order("0691000210", **long_tracking)
    for bad in (
        {**good, "customer_phone": "12345"},
        {**good, "customer_name": "ab"},
        {**good, "customer_name": "a" * 201},
        {**good, "items": []},
        {**good, "items": [{"product_slug": "kenidoux-palma", "offer_id": "palma-9", "quantity": 1}]},
        {**good, "event_id": "bad id!"},
    ):
        assert client.post(f"{API}/orders", json=bad).status_code == 422


# ----------------------------------------------------------------------------- test traffic
LIVE = ["https://kinedoux.com/products/kenidoux-palma?fbclid=AbC", "https://www.kinedoux.com/", "https://KINEDOUX.com/fr"]
NOT_LIVE = [
    None,
    "",
    "not a url",
    "http://localhost:3000/products/kenidoux-palma",
    "http://192.168.100.114:3000/",
    "https://kenidoux-frontend.5tbcv2.easypanel.host/",
    "https://kinedoux.com.evil.example/",
    "https://evil.example/?u=https://kinedoux.com/",
    "https://kinedoux.com@evil.example/",
    "https://notkinedoux.com/",
    "http://[broken",
]


@pytest.mark.parametrize("url,live", [(u, True) for u in LIVE] + [(u, False) for u in NOT_LIVE])
def test_server_events_are_only_relayed_from_the_live_site(client, monkeypatch, url, live):
    from app.api.v1 import events
    from app.services import capi_service

    sent = []
    monkeypatch.setattr(capi_service, "capi_enabled", lambda: True)
    monkeypatch.setattr(capi_service, "send_event", lambda ev: ev)
    monkeypatch.setattr(events, "spawn", lambda ev, name: sent.append(ev))

    event_id = f"evt_vc_{uuid.uuid4()}"
    r = client.post(
        f"{API}/events/track",
        json={"event_name": "ViewContent", "event_id": event_id, "event_source_url": url, "value": 287},
    )
    assert r.status_code == 202
    assert r.json() == {"ok": True, "relayed": live}
    assert [e.event_id for e in sent] == ([event_id] if live else [])


@pytest.mark.parametrize(
    "page_url,is_test,expected",
    [
        ("https://kinedoux.com/products/kenidoux-palma", False, True),
        ("https://www.kinedoux.com/products/kenidoux-palma", False, True),
        (None, False, True),  # in-app browsers can drop tracking data; the order is still real
        ("http://localhost:3000/products/kenidoux-palma", False, False),
        ("https://kenidoux-frontend.5tbcv2.easypanel.host/", False, False),
        ("https://kinedoux.com/products/kenidoux-palma", True, False),
    ],
)
def test_server_purchase_is_only_sent_for_real_orders(client, monkeypatch, page_url, is_test, expected):
    from app.database import SessionLocal
    from app.schemas.order import OrderCreate
    from app.services import capi_service, order_service

    monkeypatch.setattr(capi_service, "capi_enabled", lambda: True)
    payload = OrderCreate(**_order("0691000202", page_url=page_url))
    with SessionLocal() as db:
        order, created = order_service.create_order(db, payload, "1.1.1.1", UA, admin_test=is_test)
        assert created
        first = order_service.finalize_order(db, order.id, accepted=False)
        again = order_service.finalize_order(db, order.id, accepted=False)
        assert order.status == "confirmed"
        assert order.capi_purchase_sent is True  # sent, or marked so the sweeper leaves it alone
    assert first.send_capi is expected
    assert again.send_capi is False


def test_thank_you_page_gets_no_purchase_id_for_an_admin_test_order(client):
    from app.services.admin_auth import clear_attempts

    clear_attempts("testclient")
    token = client.post(
        f"{API}/admin/login", json={"email": "admin@kinedoux.com", "password": "test-admin-pass"}
    ).json()["token"]

    test_order = client.post(f"{API}/orders", json=_order("0691000203"), headers={"x-admin-session": token}).json()
    assert test_order["is_test"] is True
    assert client.get(f"{API}/orders/{test_order['id']}").json()["event_id"] is None

    payload = _order("0691000204")
    real_order = client.post(f"{API}/orders", json=payload).json()
    assert client.get(f"{API}/orders/{real_order['id']}").json()["event_id"] == payload["event_id"]
