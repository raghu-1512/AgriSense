
import pandas as pd
import joblib

# Step 1: Load the trained model
model = joblib.load("models/crop_recommendation_model.pkl")

# Step 2: Load the label encoder
encoder = joblib.load("models/crop_label_encoder.pkl")

print("\n===================================")
print("          AGRISMART AI")
print("       CROP RECOMMENDATION")
print("===================================")

try:
    # Step 3: Get soil and weather inputs
    N = float(input("Enter Nitrogen (N): "))
    P = float(input("Enter Phosphorus (P): "))
    K = float(input("Enter Potassium (K): "))
    temperature = float(input("Enter Temperature (C): "))
    humidity = float(input("Enter Humidity (%): "))
    ph = float(input("Enter Soil pH: "))
    rainfall = float(input("Enter Rainfall (mm): "))

    # Step 4: Prepare input with the correct feature names
    input_data = pd.DataFrame([{
        "N": N,
        "P": P,
        "K": K,
        "temperature": temperature,
        "humidity": humidity,
        "ph": ph,
        "rainfall": rainfall
    }])

    # Step 5: Predict the suitable crop
    prediction = model.predict(input_data)
    crop = encoder.inverse_transform(prediction)[0]

    # Step 6: Display the result
    print("\n===================================")
    print("       RECOMMENDATION RESULT")
    print("===================================")
    print("Recommended Crop:", crop)
    print("===================================")
    print("Note: This is a model-based recommendation.")
    print("Verify soil conditions and local agricultural advice.")

except ValueError:
    print("\nInvalid input. Please enter numeric values.")
