from sqlalchemy import Column, Integer, String, Text, DateTime, func
from .database import Base

class ContactMessage(Base):
    __tablename__ = 'contact_messages'
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200))
    email = Column(String(200))
    message = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Application(Base):
    __tablename__ = 'applications'
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200))
    email = Column(String(200))
    phone = Column(String(100))
    program_interest = Column(String(300))
    motivation = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
