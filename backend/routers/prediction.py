from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import pandas as pd
import joblib
import os
from datetime import datetime

import backend.schemas as schemas
import backend.models as models
from backend.database import get_db

router = APIRouter()

# -----------------------------------
# Load ML Files
# -----------------------------------

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
ML_PATH = os.path.join(BASE_DIR, "ML")

model = joblib.load(os.path.join(ML_PATH, "random_forest_model.pkl"))
label_encoders = joblib.load(os.path.join(ML_PATH, "label_encoders.pkl"))
target_encoder = joblib.load(os.path.join(ML_PATH, "target_encoder.pkl"))
feature_columns = joblib.load(os.path.join(ML_PATH, "feature_columns.pkl"))


# -----------------------------------
# Prediction API
# -----------------------------------

@router.post("/predict")
def predict(
    data: schemas.PredictionInput,
    db: Session = Depends(get_db)
):

    # Convert request into dictionary
    input_dict = data.model_dump()

    # -----------------------------------
    # Rename API fields to original dataset column names
    # -----------------------------------

    input_dict["Local_Authority_(District)"] = input_dict.pop("Local_Authority_District")

    input_dict["1st_Road_Class"] = input_dict.pop("First_Road_Class")

    input_dict["2nd_Road_Class"] = input_dict.pop("Second_Road_Class")

    input_dict["Pedestrian_Crossing-Human_Control"] = input_dict.pop(
        "Pedestrian_Crossing_Human_Control"
    )

    input_dict["Pedestrian_Crossing-Physical_Facilities"] = input_dict.pop(
        "Pedestrian_Crossing_Physical_Facilities"
    )

    # -----------------------------------
    # Encode categorical features
    # -----------------------------------

    categorical_columns = [

        "Road_Type",

        "Junction_Control",

        "Pedestrian_Crossing-Human_Control",

        "Pedestrian_Crossing-Physical_Facilities",

        "Light_Conditions",

        "Weather_Conditions",

        "Road_Surface_Conditions",

        "Special_Conditions_at_Site",

        "Carriageway_Hazards",

        "Did_Police_Officer_Attend_Scene_of_Accident"

    ]

    for col in categorical_columns:

        input_dict[col] = label_encoders[col].transform(
            [input_dict[col]]
        )[0]

    # -----------------------------------
    # Create DataFrame
    # -----------------------------------

    df = pd.DataFrame([input_dict])

    df = df[feature_columns]

    # -----------------------------------
    # Prediction
    # -----------------------------------

    prediction = model.predict(df)

    probability = model.predict_proba(df)

    severity = target_encoder.inverse_transform(prediction)[0]

    confidence = float(round(max(probability[0]) * 100, 2))

    # -----------------------------------
    # Save Prediction History
    # -----------------------------------

    try:
        print("EMAIL RECEIVED FROM FRONTEND:", data.user_email)
        history = models.PredictionHistory(

            user_email=data.user_email,

            predicted_severity=str(severity),

            confidence=confidence,

            prediction_date=datetime.now().strftime("%d-%m-%Y %H:%M:%S")

        )

        db.add(history)

        db.commit()

    except Exception as e:

        db.rollback()

        import traceback
        traceback.print_exc()

    # -----------------------------------
    # Return Response
    # -----------------------------------

    return {

        "predicted_severity": str(severity),

        "confidence": confidence

    }