import firebase_admin 
from firebase_admin import credentials, firestore
import pyrebase
import os
from dotenv import load_dotenv

load_dotenv()

ADMIN_KEY_PATH = "firebase_key.json"

firebaseConfig = {
    "apiKey": os.getenv("FIREBASE_API_KEY"),
    "authDomain": os.getenv("FIREBASE_AUTH_DOMAIN"),
    "databaseURL": os.getenv("FIREBASE_DATABASE_URL"),
    "projectId": os.getenv("FIREBASE_PROJECT_ID"),
    "storageBucket": os.getenv("FIREBASE_STORAGE_BUCKET"),
    "messagingSenderId": os.getenv("FIREBASE_MESSAGING_SENDER_ID"),
    "appId": os.getenv("FIREBASE_APP_ID")
}

def get_pyrebase_auth():
    firebase_app = pyrebase.initialize_app(firebaseConfig)
    return firebase_app.auth()

def init_firebase_admin():
    if not firebase_admin._apps:
        if not os.path.exists(ADMIN_KEY_PATH):
            raise FileNotFoundError(f"Không tìm thấy file {ADMIN_KEY_PATH}")
        
        cred = credentials.Certificate(ADMIN_KEY_PATH)
        firebase_admin.initialize_app(cred)

def get_firestore():
    init_firebase_admin()
    return firestore.client()