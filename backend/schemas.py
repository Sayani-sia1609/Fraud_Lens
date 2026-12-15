
from pydantic import BaseModel, Field
from typing import Annotated


class TransactionRequest(BaseModel):
    features: Annotated[
        list[float],
        Field(min_length=30, max_length=30)
    ]


class PredictionResult(BaseModel):
    predictions: dict[str, int]
