from datetime import datetime, timezone
from app.core.firebase_config import get_firestore
from firebase_admin import firestore

db = get_firestore()

def save_task(uid: str, title: str):
    doc = {
        "title": title,
        "completed": False,
        "created_at": datetime.now(timezone.utc)
    }
    db.collection("users").document(uid).collection("tasks").add(doc)

def load_tasks(uid: str):
    q = (
        db.collection("users")
        .document(uid)
        .collection("tasks")
        .order_by("created_at", direction=firestore.Query.DESCENDING)
    )

    docs = list(q.stream())
    docs.reverse()
    
    return [
        {
            "id": d.id,
            "title": d.to_dict().get("title", ""),
            "completed": d.to_dict().get("completed", False)
        }
        for d in docs
    ]

def update_task_status(uid: str, task_id: str, completed: bool):
    task_ref = db.collection("users").document(uid).collection("tasks").document(task_id)
    task_ref.update({
        "completed": completed,
        "updated_at": datetime.now(timezone.utc)
    })

def delete_tasks(user_id: str, task_id: str):
    db.collection("users") \
      .document(user_id) \
      .collection("tasks") \
      .document(task_id) \
      .delete()