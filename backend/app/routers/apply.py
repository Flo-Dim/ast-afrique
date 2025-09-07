from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import schemas, crud
from ..database import get_db
from ..utils import send_email

router = APIRouter()

@router.post('/apply')
def submit_application(payload: schemas.ApplicationCreate, db: Session = Depends(get_db)):
    try:
        record = crud.create_application(db, payload)
        subject = f"New application from {payload.name}"
        body = f"""<h3>Application</h3>
        <p><strong>Name:</strong> {payload.name}</p>
        <p><strong>Email:</strong> {payload.email}</p>
        <p><strong>Phone:</strong> {payload.phone}</p>
        <p><strong>Program interest:</strong> {payload.program_interest}</p>
        <p><strong>Motivation:</strong><br/>{payload.motivation}</p>
        """
        send_email(subject, body)
        return {'status':'ok','id': record.id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
