from pydantic import BaseModel, EmailStr

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class ApplicationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    program_interest: str | None = None
    motivation: str | None = None
