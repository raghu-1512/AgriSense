
import json
import sys
import numpy as np
import tensorflow as tf
from PIL import Image

# Step 1: Load trained model
model = tf.keras.models.load_model(
    "models/agri_disease_model.keras"
)

# Step 2: Load class names
with open("models/class_names.json", "r") as file:
    class_names = json.load(file)

# Step 3: Get image path
if len(sys.argv) < 2:
    print("Please provide an image path.")
    sys.exit(1)

image_path = sys.argv[1]

# Step 4: Read image
image = Image.open(image_path).convert("RGB")

# Step 5: Resize image
image = image.resize((224, 224))

# Step 6: Convert image into array
image_array = np.array(image, dtype=np.float32)

# Step 7: Add batch dimension
image_array = np.expand_dims(image_array, axis=0)

# Step 8: Predict disease
predictions = model.predict(image_array, verbose=0)

predicted_index = np.argmax(predictions[0])

predicted_class = class_names[predicted_index]

confidence = float(predictions[0][predicted_index]) * 100

# Step 9: Display result
print("\n====================================")
print("      AGRISMART AI")
print("    CROP DISEASE DETECTION")
print("====================================")

print("Image:", image_path)
print("Predicted Class:", predicted_class)
print("Confidence:", round(confidence, 2), "%")

print("====================================")

if confidence < 60:
    print("Warning: Low-confidence prediction.")
    print("Please upload a clearer leaf photograph.")
else:
    print("Prediction generated successfully.")

print("Note: AI predictions are not confirmed diagnoses.")
