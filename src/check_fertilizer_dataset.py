
import pandas as pd

# Load existing crop recommendation dataset
df = pd.read_csv(
    "dataset/crop_dataset/Crop_recommendation.csv"
)

print("\n===================================")
print("       FERTILIZER DATASET CHECK")
print("===================================")

print("\nDATASET SHAPE:")
print(df.shape)

print("\nCOLUMN NAMES:")
print(df.columns.tolist())

print("\nFIRST 5 RECORDS:")
print(df.head())

print("\nCROP NAMES:")
print(df["label"].unique())

print("\nNUMBER OF CROPS:")
print(df["label"].nunique())

print("\nMISSING VALUES:")
print(df.isnull().sum())
