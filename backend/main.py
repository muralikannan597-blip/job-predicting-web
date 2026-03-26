from fastapi import FastAPI
from routes import auth_routes, prediction_routes
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="Job Role Prediction API")


# CORS configuration
origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Include routes
app.include_router(auth_routes.router)
app.include_router(prediction_routes.router)

@app.get("/")
def home():
    return {"message": "Job Role Prediction API Running"}