from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

import backend.schemas as schemas
import backend.crud as crud

from backend.database import get_db

router = APIRouter()


@router.post("/signup")
def signup(
    user: schemas.UserCreate,
    db: Session = Depends(get_db)
):
    return crud.create_user(db, user)