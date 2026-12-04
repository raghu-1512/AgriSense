
import os
import json
import numpy as np
import tensorflow as tf
import matplotlib.pyplot as plt

from sklearn.metrics import (
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay
)

# Load trained model
model = tf.keras.models.load_model(
    "models/agri_disease_model.keras"
)

# Load class names
with open("models/class_names.json", "r") as file:
    class_names = json.load(file)

# Load test dataset
test_ds = tf.keras.utils.image_dataset_from_directory(
    "dataset/test",
    class_names=class_names,
    image_size=(224, 224),
    batch_size=16,
    label_mode="int",
    shuffle=False
)

# Make predictions
y_true = []
y_pred = []

for images, labels in test_ds:

    predictions = model.predict(images, verbose=0)

    predicted_classes = np.argmax(
        predictions, axis=1
    )

    y_true.extend(labels.numpy())
    y_pred.extend(predicted_classes)

# Classification report
print("\nCLASSIFICATION REPORT")
print("---------------------")

print(
    classification_report(
        y_true,
        y_pred,
        labels=list(range(len(class_names))),
        target_names=class_names,
        zero_division=0
    )
)

# Test accuracy
accuracy = np.mean(
    np.array(y_true) == np.array(y_pred)
)

print("\nTEST ACCURACY:", round(accuracy * 100, 2), "%")

# Confusion matrix
cm = confusion_matrix(
    y_true,
    y_pred,
    labels=list(range(len(class_names)))
)

fig, ax = plt.subplots(figsize=(18, 18))

display = ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=class_names
)

display.plot(
    ax=ax,
    xticks_rotation=90,
    cmap="Blues",
    colorbar=False
)

plt.title("AgriSmart AI - Crop Disease Detection")
plt.tight_layout()

os.makedirs("outputs", exist_ok=True)

plt.savefig(
    "outputs/confusion_matrix.png",
    dpi=200
)

plt.show()

print("\nEvaluation completed successfully!")
