from pydantic import BaseModel

class RegisterSchema(BaseModel):
    email: str
    password: str

class LoginSchema(BaseModel):
    email: str
    password: str
    
class AuthResponse(BaseModel):
    email: str
    uid: str
    idToken: str | None = None
    refreshToken: str | None = None