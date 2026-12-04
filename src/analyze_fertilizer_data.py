
import pandas as pd

# Load dataset
df = pd.read_csv(
    "dataset/crop_dataset/Crop_recommendation.csv"
)

# Calculate average NPK values for each crop
crop_npk = df.groupby("label")[["N", "P", "K"]].mean()

# Display results
print("\n===================================")
print("       CROP-WISE NPK ANALYSIS")
print("===================================")

print(crop_npk.round(2))

# Save results
crop_npk.to_csv(
    "outputs/crop_wise_npk_analysis.csv"
)

print("\nAnalysis saved successfully!")
print("File: outputs/crop_wise_npk_analysis.csv")
