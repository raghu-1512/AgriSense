# 🌱 AgriSmart AI

### An Intelligent AI-Based Agricultural Decision Support System

**Project Type:** Individual Final-Year B.Tech Project  
**Department:** Computer Science and Engineering  
**College:** PSCMR College of Engineering and Technology

---

## 1. Project Overview

AgriSmart AI is an intelligent agricultural decision support system designed to help farmers make better farming decisions using Artificial Intelligence and Machine Learning.

The system provides crop recommendations based on soil and environmental conditions, detects possible crop diseases from leaf images, provides demonstration-based fertilizer guidance, analyzes weather-related farming risks, and displays agricultural market price information.

The application combines a React-based frontend with a Python FastAPI backend.

## 2. Project Objectives

- Recommend suitable crops based on soil nutrients and environmental conditions.
- Detect possible crop diseases using image classification.
- Provide basic soil nutrient status information.
- Identify possible weather-related farming risks.
- Display agricultural market price information.
- Provide a simple and user-friendly agricultural dashboard.

## 3. Main Modules

### 3.1 Crop Recommendation
Uses a Random Forest machine learning model to recommend a suitable crop based on:
- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)
- Temperature
- Humidity
- Soil pH
- Rainfall

### 3.2 Crop Disease Detection
Uses a CNN-based image classification model with MobileNetV2 transfer learning to identify possible crop diseases from uploaded leaf images.

### 3.3 Fertilizer Guidance
Displays illustrative nutrient status based on Nitrogen, Phosphorus, and Potassium values. The current thresholds are for demonstration and are not scientific fertilizer recommendations.

### 3.4 Weather Risk Analysis
Uses rule-based conditions to identify possible risks such as heat stress, high humidity, fungal disease conditions, and heavy rainfall.

### 3.5 Market Price Information
Displays agricultural market-price records from a sample CSV dataset with filters for state, market, and commodity.

**Note:** Market prices are sample records, not live or verified market rates.

## 4. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend tooling | Vite |
| Styling | CSS |
| Backend | Python |
| API framework | FastAPI |
| Machine Learning | Scikit-learn |
| Deep Learning | TensorFlow / Keras |
| Image Processing | Pillow, NumPy |
| Data Processing | Pandas |
| Model Storage | Joblib |
| API Testing | Swagger UI |

## 5. Project Structure

```text
AgriSmart-AI/
│
├── backend/
│   └── main.py
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── dataset/
│   └── crop_dataset/
│       └── Crop_recommendation.csv
│
├── market_dataset/
│   └── market_prices.csv
│
├── models/
│   ├── agri_disease_model.keras
│   ├── best_model.keras
│   ├── class_names.json
│   ├── crop_recommendation_model.pkl
│   └── crop_label_encoder.pkl
│
├── src/
│   └── Machine learning scripts
│
├── outputs/
├── requirements.txt
└── README.md
```

## 6. Installation and Execution

### Prerequisites
- Python 3.12
- Node.js and npm
- Visual Studio Code

### Start the Backend

Activate the project's Python virtual environment and run:

```bash
uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend API:

```text
http://localhost:8000
```

Swagger API documentation:

```text
http://localhost:8000/docs
```

### Start the Frontend

Open another terminal:

```bash
cd frontend
npm.cmd run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 7. Machine Learning Models

**Crop Recommendation:** Random Forest Classifier.

**Crop Disease Detection:** MobileNetV2-based CNN image classification model.

The reported test accuracies from the current dataset experiments are:
- Crop Recommendation: 99.55%
- Crop Disease Detection: 97.04%

These are experimental dataset results and do not guarantee the same accuracy on real-world farm data.

## 8. Current Project Status

The following modules have been implemented and tested through the web application:

- Crop recommendation
- Crop disease detection
- Fertilizer guidance
- Weather risk analysis
- Market price information
- Backend API connectivity
- Responsive dashboard layout

## 9. Limitations

- Fertilizer thresholds are illustrative and require validation using proper soil-test and agronomic data.
- Weather risk analysis uses demonstration rules and is not a live weather forecast.
- Market price information currently uses sample CSV records.
- Disease predictions should be verified by agricultural experts before treatment decisions.

## 10. Future Enhancements

- Live weather API integration.
- Verified agricultural market-price data.
- More crop and disease datasets.
- Improved fertilizer recommendations using validated agronomic data.
- Telugu and English language support.
- Mobile application development.
- Optional IoT-based soil and environmental monitoring.

---

**AgriSmart AI – Smart Farming Through Artificial Intelligence**