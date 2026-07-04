from datetime import datetime
from typing import Any, Literal, Optional

from pydantic import BaseModel, Field, field_validator

LeadSource = Literal[
    "quote_storage",
    "quote_logistics",
    "quote_packers",
    "contact",
    "service_page",
]


class LeadCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., description="10-digit Indian mobile number")
    email: Optional[str] = None
    source: LeadSource
    details: dict[str, Any] = Field(default_factory=dict)
    message: Optional[str] = Field(default=None, max_length=2000)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        digits = "".join(ch for ch in v if ch.isdigit())
        # Accept optional 91 country prefix, keep the trailing 10 digits.
        if len(digits) == 12 and digits.startswith("91"):
            digits = digits[2:]
        if len(digits) != 10 or digits[0] not in "6789":
            raise ValueError("phone must be a valid 10-digit Indian mobile number")
        return digits

    @field_validator("email")
    @classmethod
    def validate_email(cls, v: Optional[str]) -> Optional[str]:
        if v in (None, ""):
            return None
        if "@" not in v or "." not in v.split("@")[-1]:
            raise ValueError("invalid email")
        return v.strip().lower()


class LeadOut(BaseModel):
    id: str
    name: str
    phone: str
    email: Optional[str] = None
    source: str
    details: dict[str, Any] = Field(default_factory=dict)
    message: Optional[str] = None
    status: str
    created_at: datetime


def serialize_lead(doc: dict) -> dict:
    doc = dict(doc)
    doc["id"] = str(doc.pop("_id"))
    return doc
