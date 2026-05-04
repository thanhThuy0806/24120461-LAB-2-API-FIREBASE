from fastapi import APIRouter, HTTPException, Depends
from app.dependencies.auth import get_current_user
from app.services.firestore_service import save_task, load_tasks, update_task_status, delete_tasks
from app.schemas.task import TaskSchema

router = APIRouter(prefix="/tasks", tags=["Tasks"])

WELCOME_MESSAGE = {
    "title": "Xin chào 👋! Hãy tạo task mới nào!",
    "completed": False
}

@router.post("/")
def create_task(data: TaskSchema, user=Depends(get_current_user)):
    try:
        save_task(user["uid"], data.title)
        return {
            "message": "Task created successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/")
def get_tasks(user=Depends(get_current_user)):
    try:
        docs = load_tasks(user["uid"])
        return docs if docs else [WELCOME_MESSAGE]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/{task_id}")
def update_task(task_id: str, completed: bool, user=Depends(get_current_user)):
    try:
        update_task_status(user["uid"], task_id, completed)
        return {
            "message": "Updated task successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/{task_id}")
def delete_task(task_id: str, user=Depends(get_current_user)):
    try:
        delete_tasks(user["uid"], task_id)
        return {
            "message": "Deleted task successfully"

        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))