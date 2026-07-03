from fastapi import FastAPI
import joblib
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

#ADD THIS (CORS SETUP)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allows frontend to connect
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load your trained pipeline
model = joblib.load("final_model.joblib")


@app.post("/predict")
def predict(data: dict):

    input_df = pd.DataFrame({
        'Area': [data['Area']],
        'Item': [data['Item']],
        'Year': [data['Year']],
        'average_rain_fall_mm_per_year': [data['average_rain_fall_mm_per_year']],
        'pesticides_tonnes': [data['pesticides_tonnes']],
        'avg_temp': [data['avg_temp']]
    })

    prediction = model.predict(input_df)

    return {
        "prediction": float(prediction[0])
    }