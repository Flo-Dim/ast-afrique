from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import schemas, crud
from ..database import get_db
from ..utils import send_email

router = APIRouter()

@router.post('/contact')
def submit_contact(payload: schemas.ContactCreate, db: Session = Depends(get_db)):
    try:
        record = crud.create_contact(db, payload)
        subject = f"New contact from {payload.name}"
        body = f"""<h3>Contact message</h3><p><strong>Name:</strong> {payload.name}</p><p><strong>Email:</strong> {payload.email}</p><p><strong>Message:</strong><br/>{payload.message}</p>"""
        send_email(subject, body)
        return {'status':'ok','id': record.id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
