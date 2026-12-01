import re
import uuid
from datetime import datetime
from typing import Annotated

from pydantic import BaseModel, BeforeValidator, ConfigDict, Field, StringConstraints, field_validator

# fbclid is case-sensitive. Do not trim or shorten fbc / fbp.
ClickStr = Annotated[str, StringConstraints(max_length=2048)]
EVENT_ID_RE = re.compile(r"^[A-Za-z0-9_\-]{8,100}$")


def _storable(value: str) -> str:
    """Drop what PostgreSQL text cannot hold: null characters and half of a split emoji."""
    return value.replace("\x00", "").encode("utf-8", "ignore").decode("utf-8")


def _label(limit: int) -> BeforeValidator:
    """A campaign label or a link. Too long: shorten it. Not text: leave it out."""

    def clean(value: object) -> str | None:
        return (_storable(value).strip()[:limit] or None) if isinstance(value, str) else None

    return BeforeValidator(clean)


def _whole_id(limit: int, strip: bool = True) -> BeforeValidator:
    """An id is only useful whole. Keep it exactly, or leave it out. Never shorten it."""

    def clean(value: object) -> str | None:
        if not isinstance(value, str) or _storable(value) != value:
            return None
        value = value.strip() if strip else value
        return value if len(value) <= limit else None

    return BeforeValidator(clean)


class OrderItemIn(BaseModel):
    """Client sends only *what* was chosen. Prices are always resolved server-side."""

    model_config = ConfigDict(extra="ignore")

    product_slug: str = Field(max_length=100)
    offer_id: str = Field(max_length=60)
    quantity: int = Field(default=1, ge=1, le=10)
    is_cross_sell: bool = False


class TrackingContext(BaseModel):
    """Optional ad and visit details. No value here may ever refuse a customer's order.

    Limits match the columns in app/models/order.py.
    """

    model_config = ConfigDict(extra="ignore")

    fbp: Annotated[str | None, _whole_id(2048, strip=False)] = None
    fbc: Annotated[str | None, _whole_id(2048, strip=False)] = None
    ttp: Annotated[str | None, _whole_id(255)] = None
    ttclid: Annotated[str | None, _whole_id(255)] = None
    sc_cookie1: Annotated[str | None, _whole_id(255)] = None
    sc_click_id: Annotated[str | None, _whole_id(255)] = None
    utm_source: Annotated[str | None, _label(100)] = None
    utm_medium: Annotated[str | None, _label(100)] = None
    utm_campaign: Annotated[str | None, _label(150)] = None
    utm_content: Annotated[str | None, _label(150)] = None
    utm_term: Annotated[str | None, _label(150)] = None
    visitor_id: Annotated[str | None, _whole_id(64)] = None
    session_id: Annotated[str | None, _whole_id(64)] = None
    page_url: Annotated[str | None, _label(1000)] = None


class OrderCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")

    customer_name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=200)]
    customer_phone: Annotated[str, StringConstraints(strip_whitespace=True, min_length=5, max_length=50)]
    items: list[OrderItemIn] = Field(min_length=1, max_length=12)
    event_id: str | None = None  # shared browser/server Purchase dedup id
    tracking: TrackingContext = Field(default_factory=TrackingContext)

    @field_validator("tracking", mode="before")
    @classmethod
    def _optional_tracking(cls, v: object) -> object:
        return v if isinstance(v, (dict, TrackingContext)) else {}

    @field_validator("event_id")
    @classmethod
    def _valid_event_id(cls, v: str | None) -> str | None:
        if v is None or v == "":
            return None
        if not EVENT_ID_RE.match(v):
            raise ValueError("invalid event_id")
        return v


class UpsellDecision(BaseModel):
    """Accept / decline / timeout. Price & product are decided by the server."""

    model_config = ConfigDict(extra="ignore")

    accepted: bool
    upsell_product_slug: str | None = None
    upsell_title_ar: str | None = None
    upsell_price_mad: int | None = None
    purchase_event_id: str | None = None


class UpsellOfferOut(BaseModel):
    product_slug: str
    title_ar: str
    headline_ar: str
    pitch_ar: str
    price_mad: int
    compare_at_mad: int


class OrderItemOut(BaseModel):
    product_slug: str
    offer_id: str
    title_ar: str
    quantity: int
    units: int
    price_mad: int
    compare_at_mad: int | None = None
    is_cross_sell: bool = False
    is_upsell: bool = False


class OrderOut(BaseModel):
    id: uuid.UUID
    order_number: str
    status: str
    customer_name: str
    customer_phone_local: str
    customer_phone_e164: str
    customer_phone_digits: str
    customer_country: str
    subtotal_mad: int
    upsell_added: bool
    upsell_product_slug: str | None
    upsell_price_mad: int
    total_mad: int
    currency: str
    items: list[OrderItemOut]
    event_id: str | None
    upsell_offer: UpsellOfferOut | None = None
    created_at: datetime | None = None
    is_test: bool = False


class OrderPublicOut(BaseModel):
    """Reduced view for GET /orders/{id} (thank-you page reload). No phone / tracking data."""

    id: uuid.UUID
    order_number: str
    status: str
    customer_first_name: str
    total_mad: int
    currency: str
    upsell_added: bool
    items: list[OrderItemOut]
    event_id: str | None
    upsell_offer: UpsellOfferOut | None = None
    upsell_offers: list[UpsellOfferOut] = Field(default_factory=list)
