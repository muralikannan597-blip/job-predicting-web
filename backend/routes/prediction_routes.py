# from fastapi import APIRouter
# from pydantic import BaseModel
# from ml.predict_model import predict_job
# from database.db import history_collection

# router = APIRouter(prefix="/predict", tags=["Prediction"])


# class JobInput(BaseModel):
#     degree: str
#     specialization: str
#     cgpa: float


# # Predict Job Role
# @router.post("/")
# def predict(data: JobInput):

#     results = predict_job(
#         data.degree,
#         data.specialization,
#         data.cgpa
#     )

#     # Save prediction history
#     history_collection.insert_one({
#         "degree": data.degree,
#         "specialization": data.specialization,
#         "cgpa": data.cgpa,
#         "predictions": results
#     })

#     return {
#         "predictions": results
#     }


# # Get Prediction History
# @router.get("/history")
# def get_history():

#     history = list(history_collection.find({}, {"_id": 0}))

#     return {
#         "history": history
#     }








from fastapi import APIRouter, Depends
from pydantic import BaseModel
from ml.predict_model import predict_job
from database.db import history_collection
from auth.jwt_handler import verify_token

router = APIRouter(prefix="/predict", tags=["Prediction"])


class JobInput(BaseModel):
    degree: str
    specialization: str
    cgpa: float


# Predict Job
@router.post("/")
def predict(data: JobInput, user=Depends(verify_token)):

    results = predict_job(
        data.degree,
        data.specialization,
        data.cgpa
    )

    history_collection.insert_one({
        "user_email": user["email"],
        "degree": data.degree,
        "specialization": data.specialization,
        "cgpa": data.cgpa,
        "predictions": results
    })

    return {
        "predictions": results
    }


# Get History
@router.get("/history")
def get_history(user=Depends(verify_token)):

    history = list(
        history_collection.find(
            {"user_email": user["email"]},
            {"_id": 0}
        )
    )

    return {
        "history": history
    }