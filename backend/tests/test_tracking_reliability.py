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
