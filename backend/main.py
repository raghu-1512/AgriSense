from fastapi import UploadFile, File, HTTPException, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from PIL import Image
from pathlib import Path
import numpy as np
import pandas as pd
import tensorflow as tf
import joblib
import io
import json

app = FastAPI(title="AgriSmart AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "models"
MARKET_DATA_FILE = BASE_DIR / "market_dataset" / "market_prices.csv"

crop_model = joblib.load(MODEL_DIR / "crop_recommendation_model.pkl")
crop_encoder = joblib.load(MODEL_DIR / "crop_label_encoder.pkl")


class CropInput(BaseModel):
    N: float = Field(ge=0)
    P: float = Field(ge=0)
    K: float = Field(ge=0)
    temperature: float
    humidity: float = Field(ge=0, le=100)
    ph: float = Field(ge=0, le=14)
    rainfall: float = Field(ge=0)


class FertilizerInput(BaseModel):
    crop: str = Field(min_length=1)
    N: float = Field(ge=0)
    P: float = Field(ge=0)
    K: float = Field(ge=0)


class WeatherInput(BaseModel):
    crop: str = Field(min_length=1)
    temperature: float
    humidity: float = Field(ge=0, le=100)
    rainfall: float = Field(ge=0)


@app.get("/")
def home():
    return {"message": "Welcome to AgriSmart AI Backend!"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/recommend-crop")
def recommend_crop(data: CropInput):
    input_data = pd.DataFrame([{
        "N": data.N,
        "P": data.P,
        "K": data.K,
        "temperature": data.temperature,
        "humidity": data.humidity,
        "ph": data.ph,
        "rainfall": data.rainfall,
    }])

    prediction = crop_model.predict(input_data)
    crop = crop_encoder.inverse_transform(prediction)[0]

    return {
        "recommended_crop": crop,
        "message": "Crop recommendation generated successfully",
    }


disease_model = tf.keras.models.load_model(
    MODEL_DIR / "agri_disease_model.keras"
)

with open(MODEL_DIR / "class_names.json", "r", encoding="utf-8") as file:
    class_names = json.load(file)


@app.post("/predict-disease")
async def predict_disease(file: UploadFile = File(...)):
    if file.content_type not in ["image/jpeg", "image/png", "image/jpg"]:
        raise HTTPException(
            status_code=400,
            detail="Please upload a JPG or PNG image.",
        )

    try:
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        image = image.resize((224, 224))

        image_array = np.array(image, dtype=np.float32)
        image_array = np.expand_dims(image_array, axis=0)

        predictions = disease_model.predict(image_array, verbose=0)
        predicted_index = int(np.argmax(predictions[0]))
        confidence = float(predictions[0][predicted_index]) * 100
        disease_name = class_names[predicted_index]

        return {
            "predicted_disease": disease_name,
            "confidence": round(confidence, 2),
            "message": "Disease prediction completed successfully",
        }

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(exc)}",
        )


@app.post("/fertilizer-guidance")
def fertilizer_guidance(data: FertilizerInput):
    # Illustrative thresholds only; not agronomic recommendations.
    demo_thresholds = {"N": 50, "P": 30, "K": 30}

    nutrients = {
        "Nitrogen": (data.N, demo_thresholds["N"]),
        "Phosphorus": (data.P, demo_thresholds["P"]),
        "Potassium": (data.K, demo_thresholds["K"]),
    }

    results = {}
    for name, (value, threshold) in nutrients.items():
        if value < threshold:
            status = "Below demonstration threshold"
        else:
            status = "At or above demonstration threshold"

        results[name] = {"value": value, "status": status}

    return {
        "crop": data.crop.strip(),
        "nutrient_status": results,
        "message": "Demonstration nutrient analysis completed",
        "disclaimer": (
            "These thresholds are illustrative only, not fertilizer "
            "recommendations. Use a laboratory soil test and local "
            "agricultural guidance before applying fertilizer."
        ),
    }


@app.post("/weather-risk")
def weather_risk(data: WeatherInput):
    crop = data.crop.strip().lower()
    temperature = data.temperature
    humidity = data.humidity
    rainfall = data.rainfall

    risks = []
    recommendations = []

    if temperature >= 38:
        risks.append("High temperature / Heat stress")
        recommendations.append("Monitor crops for heat stress.")

    if humidity >= 85:
        risks.append("High humidity / Possible fungal disease conditions")
        recommendations.append("Check leaves regularly for fungal symptoms.")

    if rainfall >= 100:
        risks.append("Heavy rainfall / Possible waterlogging")
        recommendations.append("Check field drainage.")

    if rainfall <= 5:
        risks.append("Very low rainfall / Dry spell")
        recommendations.append("Monitor soil moisture and irrigation needs.")

    if crop == "rice":
        if rainfall >= 100:
            risks.append(
                "Rice field may experience excessive water accumulation."
            )
            recommendations.append("Check water levels and field drainage.")

    elif crop == "wheat":
        if temperature >= 30:
            risks.append("High temperature may affect wheat growth.")
            recommendations.append("Monitor crop development and heat stress.")

    elif crop == "tomato":
        if humidity >= 80:
            risks.append("Tomato may face increased fungal disease risk.")
            recommendations.append("Monitor leaves for early disease symptoms.")

    elif crop == "cotton":
        if rainfall >= 100:
            risks.append("Excessive rainfall may affect cotton fields.")
            recommendations.append("Check drainage and monitor plant health.")

    elif crop == "maize":
        if temperature >= 38:
            risks.append("High temperature may cause maize heat stress.")
            recommendations.append("Monitor soil moisture and crop condition.")

    if len(risks) == 0:
        risk_level = "LOW"
    elif len(risks) >= 3:
        risk_level = "HIGH"
    else:
        risk_level = "MODERATE"

    return {
        "crop": crop,
        "weather": {
            "temperature": temperature,
            "humidity": humidity,
            "rainfall": rainfall,
        },
        "risk_level": risk_level,
        "identified_risks": risks,
        "recommendations": recommendations,
        "message": "Weather risk analysis completed",
        "disclaimer": (
            "Demonstration rules only. These thresholds are not validated "
            "forecasts or agronomic advice. Follow local agricultural guidance."
        ),
    }


@app.get("/market-prices")
def get_market_prices(
    state: str | None = None,
    market: str | None = None,
    commodity: str | None = None,
):
    """
    Return records from the project's sample market_prices.csv file.
    Optional filters are case-insensitive exact matches.
    """
    if not MARKET_DATA_FILE.exists():
        raise HTTPException(
            status_code=404,
            detail=(
                "Market price dataset not found. Place market_prices.csv "
                "inside the market_dataset folder."
            ),
        )

    try:
        df = pd.read_csv(MARKET_DATA_FILE)
        required_columns = {
            "State", "Market", "Commodity", "Modal_Price", "Date"
        }

        missing_columns = required_columns.difference(df.columns)
        if missing_columns:
            raise HTTPException(
                status_code=500,
                detail=(
                    "Market dataset is missing columns: "
                    + ", ".join(sorted(missing_columns))
                ),
            )

        df = df.dropna(subset=["State", "Market", "Commodity", "Modal_Price", "Date"])

        if state:
            df = df[df["State"].astype(str).str.casefold() == state.strip().casefold()]
        if market:
            df = df[df["Market"].astype(str).str.casefold() == market.strip().casefold()]
        if commodity:
            df = df[
                df["Commodity"].astype(str).str.casefold()
                == commodity.strip().casefold()
            ]

        records = []
        for row in df.to_dict(orient="records"):
            records.append({
                "state": str(row["State"]),
                "market": str(row["Market"]),
                "commodity": str(row["Commodity"]),
                "modal_price": float(row["Modal_Price"]),
                "date": str(row["Date"]),
            })

        return {
            "count": len(records),
            "prices": records,
            "data_type": "sample_dataset",
            "message": "Market prices retrieved from the project's sample CSV dataset.",
            "disclaimer": (
                "These are sample dataset values, not live or verified market prices. "
                "Check an official market source before making selling decisions."
            ),
        }

    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Unable to read market price dataset: {str(exc)}",
        )
