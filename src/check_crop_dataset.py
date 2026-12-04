
import pandas as pd

# Load the crop recommendation dataset
df = pd.read_csv("dataset/crop_dataset/Crop_recommendation.csv")

print("\nFIRST FIVE ROWS")
print(df.head())

print("\nDATASET INFORMATION")
print(df.info())

print("\nDATASET SHAPE")
print(df.shape)

print("\nMISSING VALUES")
print(df.isnull().sum())

print("\nAVAILABLE CROPS")
print(df["label"].unique())

print("\nNUMBER OF CROPS")
print(df["label"].nunique())
