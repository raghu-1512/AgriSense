
import pandas as pd
import matplotlib.pyplot as plt
import os

# Load market dataset
df = pd.read_csv("market_dataset/market_prices.csv")

print("\n===================================")
print("    AGRISMART AI")
print("    MARKET PRICE ANALYSIS")
print("===================================")

# Display dataset
print("\nMARKET DATA:")
print(df)

# Average price by commodity
print("\nAVERAGE PRICE BY COMMODITY:")
commodity_avg = df.groupby("Commodity")["Modal_Price"].mean()
print(commodity_avg)

# Highest price record
highest = df.loc[df["Modal_Price"].idxmax()]

print("\nHIGHEST PRICE:")
print(highest)

# Lowest price record
lowest = df.loc[df["Modal_Price"].idxmin()]

print("\nLOWEST PRICE:")
print(lowest)

# Create output folder
os.makedirs("outputs", exist_ok=True)

# Plot commodity-wise average price
plt.figure(figsize=(10, 6))
commodity_avg.sort_values(ascending=False).plot(
    kind="bar", title="Average Market Price by Commodity"
)

plt.xlabel("Commodity")
plt.ylabel("Average Price")
plt.xticks(rotation=45)
plt.tight_layout()

plt.savefig("outputs/commodity_average_prices.png")
plt.show()

print("\nAnalysis completed successfully!")
print("Chart saved in outputs/commodity_average_prices.png")
