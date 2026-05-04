from fastapi import FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from app.routers.auth import router as auth_router
from app.routers.tasks import router as task_router

app = FastAPI()

@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    return Response(status_code=204)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(auth_router)
app.include_router(task_router)

@app.get("/")
def read_root():
    return {
        "message": "API is running"
    }

@app.get("/health")
def health():
    return {
        "status": "ok"
    }