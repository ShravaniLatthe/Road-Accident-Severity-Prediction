from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

from backend.database import engine
import backend.models as models

from backend.routers import signup
from backend.routers import login
from backend.routers import prediction
from backend.routers import history

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Road Accident Severity Prediction API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # For development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(signup.router)
app.include_router(login.router)
app.include_router(prediction.router)
app.include_router(history.router)

# -----------------------------
# Frontend Path
# -----------------------------
BASE_DIR = os.path.dirname(os.path.dirname(__file__))
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")

# CSS & JS
app.mount("/css", StaticFiles(directory=os.path.join(FRONTEND_DIR, "css")), name="css")
app.mount("/js", StaticFiles(directory=os.path.join(FRONTEND_DIR, "js")), name="js")

# Login Page
@app.get("/")
def home():
    return FileResponse(os.path.join(FRONTEND_DIR, "login.html"))

# Other Pages
@app.get("/signup")
def signup_page():
    return FileResponse(os.path.join(FRONTEND_DIR, "signup.html"))

@app.get("/home")
def home_page():
    return FileResponse(os.path.join(FRONTEND_DIR, "home.html"))

@app.get("/prediction")
def prediction_page():
    return FileResponse(os.path.join(FRONTEND_DIR, "prediction.html"))

@app.get("/dashboard")
def dashboard_page():
    return FileResponse(os.path.join(FRONTEND_DIR, "dashboard.html"))

@app.get("/history")
def history_page():
    return FileResponse(os.path.join(FRONTEND_DIR, "history.html"))