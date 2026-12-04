import os
import tensorflow as tf

best_model = tf.keras.models.load_model(
    "models/best_model.keras"
)

best_model.save(
    "models/agri_disease_model.keras"
)

print("Model saved successfully!")

print(
    "File exists:",
    os.path.exists("models/agri_disease_model.keras")
)