from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from backend.database import get_db
import backend.models as models

router = APIRouter()

@router.get("/history-data")
def get_history(

    user_email: str = Query(...),

    db: Session = Depends(get_db)

):

    history = db.query(models.PredictionHistory).filter(

        models.PredictionHistory.user_email == user_email

    ).all()

    return history