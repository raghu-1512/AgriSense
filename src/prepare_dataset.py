
import os
import shutil
import random
from pathlib import Path

random.seed(42)

SOURCE = Path("PlantVillage-Dataset/raw/color")
DESTINATION = Path("dataset")

TRAIN_RATIO = 0.70
VAL_RATIO = 0.15

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png"}

# Create split folders
for split in ["train", "validation", "test"]:
    (DESTINATION / split).mkdir(parents=True, exist_ok=True)

# Get all crop disease classes
classes = [
    folder for folder in SOURCE.iterdir()
    if folder.is_dir()
]

if not classes:
    raise FileNotFoundError(
        "No class folders found. Check the PlantVillage dataset path."
    )

# Split images class by class
for class_folder in sorted(classes):

    images = [
        file for file in class_folder.iterdir()
        if file.suffix.lower() in IMAGE_EXTENSIONS
    ]

    random.shuffle(images)

    total = len(images)

    train_end = int(total * TRAIN_RATIO)
    val_end = int(total * (TRAIN_RATIO + VAL_RATIO))

    train_images = images[:train_end]
    val_images = images[train_end:val_end]
    test_images = images[val_end:]

    splits = {
        "train": train_images,
        "validation": val_images,
        "test": test_images
    }

    for split, files in splits.items():

        output_folder = DESTINATION / split / class_folder.name
        output_folder.mkdir(parents=True, exist_ok=True)

        for image in files:
            shutil.copy2(
                image,
                output_folder / image.name
            )

    print(
        f"{class_folder.name}: "
        f"Train={len(train_images)}, "
        f"Validation={len(val_images)}, "
        f"Test={len(test_images)}"
    )

print("\nDataset splitting completed successfully!")
