
print("\n====================================")
print("          AGRISMART AI")
print("   CROP-SPECIFIC WEATHER ANALYSIS")
print("====================================")

# Get crop and weather details
crop = input("Enter Crop Name: ").strip().lower()

temperature = float(input("Enter Temperature (C): "))
humidity = float(input("Enter Humidity (%): "))
rainfall = float(input("Enter Rainfall (mm): "))

risks = []
recommendations = []

# General weather analysis
if temperature >= 38:
    risks.append("High temperature / Heat stress")
    recommendations.append("Monitor crops for heat stress.")

if humidity >= 85:
    risks.append("High humidity / Possible fungal disease conditions")
    recommendations.append("Check leaves regularly for fungal symptoms.")

if rainfall >= 100:
    risks.append("Heavy rainfall / Possible waterlogging")
    recommendations.append("Check field drainage.")

if rainfall <= 5:
    risks.append("Very low rainfall / Dry spell")
    recommendations.append("Monitor soil moisture and irrigation needs.")

# Crop-specific analysis
print("\nCROP-SPECIFIC ANALYSIS")

if crop == "rice":
    if rainfall >= 100:
        risks.append("Rice field may experience excessive water accumulation.")
        recommendations.append("Check water levels and field drainage.")

elif crop == "wheat":
    if temperature >= 30:
        risks.append("High temperature may affect wheat growth.")
        recommendations.append("Monitor crop development and heat stress.")

elif crop == "tomato":
    if humidity >= 80:
        risks.append("Tomato may face increased fungal disease risk.")
        recommendations.append("Monitor leaves for early disease symptoms.")

elif crop == "cotton":
    if rainfall >= 100:
        risks.append("Excessive rainfall may affect cotton fields.")
        recommendations.append("Check drainage and monitor plant health.")

elif crop == "maize":
    if temperature >= 38:
        risks.append("High temperature may cause maize heat stress.")
        recommendations.append("Monitor soil moisture and crop condition.")

else:
    print("No crop-specific rule is available for this crop.")
    print("General weather analysis will be displayed.")

# Determine overall risk
if len(risks) == 0:
    risk_level = "LOW"
elif len(risks) >= 3:
    risk_level = "HIGH"
else:
    risk_level = "MODERATE"

# Display report
print("\n====================================")
print("          WEATHER REPORT")
print("====================================")

print("Selected Crop:", crop)
print("Temperature:", temperature, "°C")
print("Humidity:", humidity, "%")
print("Rainfall:", rainfall, "mm")

print("\nOverall Risk Level:", risk_level)

if risks:
    print("\nIdentified Risks:")
    for risk in risks:
        print("-", risk)

    print("\nFarmer Recommendations:")
    for recommendation in recommendations:
        print("-", recommendation)
else:
    print("No risks identified by the current rules.")

print("\n====================================")
print("Note: Demonstration rules only.")
print("Follow local agricultural advice.")
print("====================================")
