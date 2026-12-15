
from fastapi import FastAPI
from pydantic import BaseModel
from predict import predict_fraud
from pydantic import BaseModel, Field
from typing import Annotated
from schemas import TransactionRequest, PredictionResult
from fastapi.middleware.cors import CORSMiddleware
import os


app = FastAPI(title="FraudLens API")


class Transaction(BaseModel):
    features: Annotated[
        list[float],
        Field(
            min_length=30,
            max_length=30,
            description="Transaction feature vector containing exactly 30 numerical values."
        )
    ]
    
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"] + [o for o in os.environ.get("CORS_ORIGINS", "").split(",") if o],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "FraudLens API is running"}


@app.post("/predict", response_model=PredictionResult)
def predict(transaction: TransactionRequest):
    predictions = predict_fraud(transaction.features)

    return {"predictions": predictions}
