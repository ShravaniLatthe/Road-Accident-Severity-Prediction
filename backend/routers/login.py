from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

import backend.schemas as schemas
import backend.crud as crud
import backend.auth as auth

from backend.database import get_db

router = APIRouter()


@router.post("/login")
def login(
    user: schemas.UserLogin,
    db: Session = Depends(get_db)
):

    db_user = crud.get_user_by_email(db, user.email)

    if db_user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if not auth.verify_password(
        user.password,
        db_user.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid password"
        )

    return {
        "message": "Login Successful",
        "user_id": db_user.id,
        "name": db_user.name
    }