from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str

from pydantic import BaseModel

class PredictionInput(BaseModel):
    user_email: str
    Police_Force: int
    Number_of_Vehicles: int
    Number_of_Casualties: int
    Day_of_Week: int
    Local_Authority_District: int
    First_Road_Class: int

    Road_Type: str

    Speed_limit: int

    Junction_Control: str

    Second_Road_Class: int

    Pedestrian_Crossing_Human_Control: str

    Pedestrian_Crossing_Physical_Facilities: str

    Light_Conditions: str

    Weather_Conditions: str

    Road_Surface_Conditions: str

    Special_Conditions_at_Site: str

    Carriageway_Hazards: str

    Urban_or_Rural_Area: int

    Did_Police_Officer_Attend_Scene_of_Accident: str

    Year: int