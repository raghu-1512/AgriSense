import os

DATASET_PATH = "PlantVillage-Dataset/raw/color"

if os.path.exists(DATASET_PATH):
    classes = os.listdir(DATASET_PATH)

    print("Dataset downloaded successfully!")
    print("Number of classes:", len(classes))

    for class_name in sorted(classes):
        folder = os.path.join(DATASET_PATH, class_name)

        if os.path.isdir(folder):
            count = len([
                f for f in os.listdir(folder)
                if f.lower().endswith((".jpg", ".jpeg", ".png"))
            ])

            print(f"{class_name}: {count} images")
else:
    print("Dataset folder not found.")