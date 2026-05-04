from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import RedirectResponse
from firebase_admin import auth as admin_auth
from app.schemas.auth import RegisterSchema, LoginSchema
from app.core.firebase_config import init_firebase_admin, get_pyrebase_auth
from app.dependencies.auth import get_current_user

router = APIRouter(prefix="/auth", tags=["Authentication"])

auth_client = get_pyrebase_auth()
init_firebase_admin()

@router.post("/register")
def register(data: RegisterSchema):
    try: 
        auth_client.create_user_with_email_and_password(data.email, data.password)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/login")
def login(data: LoginSchema):
    try: 
        user = auth_client.sign_in_with_email_and_password(data.email, data.password)
        return {
            "email": data.email,
            "uid": user["localId"],
            "idToken": user["idToken"],
            "refreshToken": user.get("refreshToken")
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/me")
def me(user=Depends(get_current_user)):
    return {
        "email": user["email"],
        "uid": user["uid"]
    }