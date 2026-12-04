import os
import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.preprocessing import LabelEncoder

# Load dataset
df = pd.read_csv("dataset/crop_dataset/Crop_recommendation.csv")

# Separate input features and target
X = df.drop("label", axis=1)
y = df["label"]

# Encode crop names
encoder = LabelEncoder()
y_encoded = encoder.fit_transform(y)

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y_encoded,
    test_size=0.20,
    random_state=42,
    stratify=y_encoded
)

# Create Random Forest model
model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)

# Train model
print("Training Crop Recommendation Model...")
model.fit(X_train, y_train)

# Evaluate model
y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print("\nCROP RECOMMENDATION RESULTS")
print("---------------------------")
print("Test Accuracy:", round(accuracy * 100, 2), "%")

print("\nClassification Report:")
print(classification_report(
    y_test,
    y_pred,
    target_names=encoder.classes_
))

# Save model and encoder
os.makedirs("models", exist_ok=True)

joblib.dump(model, "models/crop_recommendation_model.pkl")
joblib.dump(encoder, "models/crop_label_encoder.pkl")

print("\nModel and label encoder saved successfully!")