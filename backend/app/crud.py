from sqlalchemy.orm import Session
from . import models, schemas

def create_contact(db: Session, contact: schemas.ContactCreate):
    db_obj = models.ContactMessage(name=contact.name, email=contact.email, message=contact.message)
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def create_application(db: Session, application: schemas.ApplicationCreate):
    db_obj = models.Application(
        name=application.name, email=application.email, phone=application.phone or '', program_interest=application.program_interest or '', motivation=application.motivation or ''
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj
