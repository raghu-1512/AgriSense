
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import os

# Load dataset
df = pd.read_csv("dataset/crop_dataset/Crop_recommendation.csv")

# Separate input features and target
X = df.drop("label", axis=1)
y = df["label"]

# Encode crop names into numbers
encoder = LabelEncoder()
y_encoded = encoder.fit_transform(y)

# Split dataset into training and testing
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y_encoded,
    test_size=0.20,
    random_state=42,
    stratify=y_encoded
)

# Create output folder
os.makedirs("outputs", exist_ok=True)

# Save crop names for future predictions
os.makedirs("models", exist_ok=True)

import joblib
joblib.dump(encoder, "models/crop_label_encoder.pkl")

# Display results
print("DATA PREPROCESSING COMPLETED!")
print("--------------------------------")
print("Total records:", len(df))
print("Training records:", len(X_train))
print("Testing records:", len(X_test))
print("Number of crop classes:", len(encoder.classes_))

print("\nCrop classes:")
print(encoder.classes_)

print("\nTraining and testing data prepared successfully!")
