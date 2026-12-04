
print("\n===================================")
print("          AGRISMART AI")
print("      FERTILIZER GUIDANCE")
print("===================================")

try:
    crop = input("Enter crop name: ").strip()

    N = float(input("Enter Nitrogen (N): "))
    P = float(input("Enter Phosphorus (P): "))
    K = float(input("Enter Potassium (K): "))

    # Demonstration thresholds only.
    # Replace these after confirming soil-test units
    # and crop-specific local recommendations.
    demo_thresholds = {
        "N": 50,
        "P": 30,
        "K": 30
    }

    print("\n===================================")
    print("       SOIL NUTRIENT STATUS")
    print("===================================")

    nutrients = {
        "Nitrogen": (N, demo_thresholds["N"]),
        "Phosphorus": (P, demo_thresholds["P"]),
        "Potassium": (K, demo_thresholds["K"])
    }

    for name, (value, threshold) in nutrients.items():
        if value < threshold:
            status = "Below demonstration threshold"
        else:
            status = "At or above demonstration threshold"

        print(f"{name}: {value} - {status}")

    print("\nCrop:", crop)

    print("\nIMPORTANT:")
    print("These are demonstration statuses, not")
    print("scientific fertilizer recommendations.")
    print("Use a laboratory soil test and local")
    print("agricultural guidance before application.")

except ValueError:
    print("\nInvalid input. Enter numeric NPK values.")
