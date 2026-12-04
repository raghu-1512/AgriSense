
import pandas as pd

# Load market price dataset
df = pd.read_csv("market_dataset/market_prices.csv")

print("\n======================================")
print("             AGRISMART AI")
print("       AGRICULTURAL MARKET PRICES")
print("======================================")

# Get crop name
crop = input("\nEnter Crop Name: ").strip().lower()

# Filter crop records
crop_data = df[df["crop"].str.lower() == crop]

if crop_data.empty:
    print("\nSorry! No market information available for this crop.")

else:
    print("\nMARKET PRICE DETAILS")
    print("--------------------------------------")

    print(crop_data.to_string(index=False))

    # Find highest and lowest modal prices
    highest = crop_data.loc[crop_data["modal_price"].idxmax()]
    lowest = crop_data.loc[crop_data["modal_price"].idxmin()]

    print("\n======================================")
    print("          MARKET COMPARISON")
    print("======================================")

    print(
        "Highest Modal Price:",
        highest["market"],
        "- Rs.",
        highest["modal_price"],
        "per quintal"
    )

    print(
        "Lowest Modal Price:",
        lowest["market"],
        "- Rs.",
        lowest["modal_price"],
        "per quintal"
    )

    difference = highest["modal_price"] - lowest["modal_price"]

    print("\nPrice Difference: Rs.", difference, "per quintal")

    print("\nNote: These are demonstration prices.")
    print("Verify current prices before selling.")

print("\n======================================")
