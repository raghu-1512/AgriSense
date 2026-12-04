import pandas as pd
import matplotlib.pyplot as plt

# Load crop-wise NPK analysis
df = pd.read_csv("outputs/crop_wise_npk_analysis.csv")

# Set crop names as index
df = df.set_index("label")

# Create bar chart
df[["N", "P", "K"]].plot(
    kind="bar",
    figsize=(14, 7)
)

# Add chart details
plt.title("Crop-wise Average NPK Nutrient Analysis")
plt.xlabel("Crop Name")
plt.ylabel("Average Nutrient Value")
plt.xticks(rotation=45)
plt.legend(title="Nutrients")
plt.tight_layout()

# Save chart
plt.savefig("outputs/crop_wise_npk_analysis.png")

plt.show()

print("NPK chart created successfully!")