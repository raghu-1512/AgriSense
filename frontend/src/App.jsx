
import { useEffect, useState } from "react";
import "./App.css";


const getDiseaseGuidance = (diseaseName) => {
  const disease = diseaseName.toLowerCase();

  if (disease.includes("healthy")) {
    return {
      status: "Healthy",
      symptoms: "No disease detected by the model.",
      action: "Continue regular crop monitoring and inspect leaves regularly.",
      prevention: "Maintain proper irrigation, balanced nutrition, field sanitation, and pest monitoring.",
    };
  }

  if (disease.includes("apple_scab")) {
    return {
      status: "Disease detected",
      symptoms: "Olive-green or dark scabby spots on leaves and fruit.",
      action: "Remove fallen infected leaves and seek local advice about suitable disease management.",
      prevention: "Improve air circulation, prune appropriately, and use resistant varieties where available.",
    };
  }

  if (disease.includes("black_rot")) {
    return {
      status: "Disease detected",
      symptoms: "Dark leaf spots and possible fruit rot.",
      action: "Remove infected plant material and avoid leaving diseased fruit in the field.",
      prevention: "Maintain field sanitation, prune for airflow, and avoid unnecessary leaf wetness.",
    };
  }

  if (disease.includes("cedar_apple_rust")) {
    return {
      status: "Disease detected",
      symptoms: "Yellow-orange spots on apple leaves.",
      action: "Inspect nearby host plants and ask a local horticulture expert about management.",
      prevention: "Use resistant apple varieties where suitable and manage nearby alternate hosts where practical.",
    };
  }

  if (disease.includes("powdery_mildew")) {
    return {
      status: "Disease detected",
      symptoms: "White powder-like growth on leaves.",
      action: "Remove severely affected leaves when practical and improve airflow around plants.",
      prevention: "Avoid overcrowding, monitor plants regularly, and use locally recommended resistant varieties.",
    };
  }

  if (disease.includes("cercospora") || disease.includes("gray_leaf_spot")) {
    return {
      status: "Disease detected",
      symptoms: "Gray or brown rectangular lesions on maize leaves.",
      action: "Inspect affected plants and manage infected crop residues appropriately.",
      prevention: "Use resistant varieties and rotate crops with non-host plants.",
    };
  }

  if (disease.includes("common_rust")) {
    return {
      status: "Disease detected",
      symptoms: "Small reddish-brown raised pustules on maize leaves.",
      action: "Monitor disease spread and consult an agricultural expert if infection increases.",
      prevention: "Grow resistant varieties and monitor crops during humid conditions.",
    };
  }

  if (disease.includes("northern_leaf_blight")) {
    return {
      status: "Disease detected",
      symptoms: "Long, cigar-shaped gray-green or brown lesions on maize leaves.",
      action: "Inspect nearby plants and manage infected crop residues.",
      prevention: "Use resistant hybrids and practice crop rotation.",
    };
  }

  if (disease.includes("esca") || disease.includes("black_measles")) {
    return {
      status: "Disease detected",
      symptoms: "Leaf discoloration and possible dark streaking or fruit symptoms in grapevines.",
      action: "Have affected vines inspected by a grape disease specialist.",
      prevention: "Protect pruning wounds using locally recommended practices and use healthy planting material.",
    };
  }

  if (disease.includes("leaf_blight") || disease.includes("isariopsis")) {
    return {
      status: "Disease detected",
      symptoms: "Brown or dark leaf spots that may expand into blighted areas.",
      action: "Remove affected leaves when practical and seek local disease-management advice.",
      prevention: "Improve airflow, avoid prolonged leaf wetness, and maintain vineyard sanitation.",
    };
  }

  if (disease.includes("citrus_greening") || disease.includes("haunglongbing")) {
    return {
      status: "Disease detected",
      symptoms: "Blotchy yellow leaves, uneven fruit coloring, and small or misshapen fruit.",
      action: "Get confirmation from a plant health expert. Follow local quarantine and reporting guidance.",
      prevention: "Use certified disease-free planting material and monitor and manage the citrus psyllid vector.",
    };
  }

  if (disease.includes("bacterial_spot")) {
    return {
      status: "Disease detected",
      symptoms: "Small dark or water-soaked spots on leaves; some may develop yellow margins.",
      action: "Avoid handling wet plants, remove badly affected material where appropriate, and seek local advice.",
      prevention: "Use clean seeds or seedlings, avoid overhead irrigation, and sanitize tools.",
    };
  }

  if (disease.includes("early_blight")) {
    return {
      status: "Disease detected",
      symptoms: "Brown spots, often with concentric ring patterns on older leaves.",
      action: "Remove heavily affected lower leaves and avoid splashing soil onto foliage.",
      prevention: "Rotate crops, mulch soil, and maintain adequate plant spacing.",
    };
  }

  if (disease.includes("late_blight")) {
    return {
      status: "Disease detected",
      symptoms: "Water-soaked patches that can rapidly turn brown or black.",
      action: "Treat as potentially urgent. Isolate affected plant material and obtain prompt local expert advice.",
      prevention: "Use healthy planting material, avoid prolonged leaf wetness, and monitor weather conditions.",
    };
  }

  if (disease.includes("leaf_mold")) {
    return {
      status: "Disease detected",
      symptoms: "Yellow patches on upper leaf surfaces and mold growth underneath.",
      action: "Remove badly affected leaves and improve ventilation.",
      prevention: "Reduce excess humidity, space plants properly, and avoid wetting leaves.",
    };
  }

  if (disease.includes("septoria")) {
    return {
      status: "Disease detected",
      symptoms: "Small circular spots with dark borders and tiny dark dots.",
      action: "Remove affected lower leaves and avoid working among wet plants.",
      prevention: "Rotate crops, remove infected debris, and use mulch to reduce soil splash.",
    };
  }

  if (disease.includes("spider_mites")) {
    return {
      status: "Pest detected",
      symptoms: "Fine leaf speckling, yellowing, and sometimes webbing beneath leaves.",
      action: "Inspect leaf undersides and seek advice on suitable integrated pest management.",
      prevention: "Monitor regularly, conserve beneficial insects, and avoid unnecessary broad-spectrum pesticides.",
    };
  }

  if (disease.includes("target_spot")) {
    return {
      status: "Disease detected",
      symptoms: "Brown circular leaf lesions with concentric rings.",
      action: "Remove affected plant debris and improve airflow.",
      prevention: "Use crop rotation, adequate spacing, and careful irrigation.",
    };
  }

  if (disease.includes("yellow_leaf_curl")) {
    return {
      status: "Disease detected",
      symptoms: "Yellowing, upward leaf curling, and stunted plant growth.",
      action: "Inspect for whiteflies and seek local expert confirmation of the suspected virus.",
      prevention: "Use healthy seedlings, manage whitefly vectors, and remove confirmed infected plants according to local guidance.",
    };
  }

  if (disease.includes("mosaic_virus")) {
    return {
      status: "Disease detected",
      symptoms: "Mosaic-like light and dark green patterns, sometimes with leaf distortion.",
      action: "Isolate suspected plants and seek expert confirmation. Avoid handling healthy plants after infected ones.",
      prevention: "Use virus-free seeds or seedlings, control relevant insect vectors, and sanitize tools.",
    };
  }

  if (disease.includes("leaf_scorch")) {
    return {
      status: "Disease detected",
      symptoms: "Brown or scorched areas along leaf margins and surfaces.",
      action: "Remove severely affected leaves when practical and check irrigation and plant health.",
      prevention: "Maintain appropriate watering, good field sanitation, and suitable plant spacing.",
    };
  }

  return {
    status: "Possible disease detected",
    symptoms: "The AI identified a possible crop health problem.",
    action: "Inspect the plant carefully and consult a local agricultural expert for confirmation.",
    prevention: "Maintain field sanitation, monitor plants regularly, and use healthy planting material.",
  };
};

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");

  // Crop recommendation states
  const [form, setForm] = useState({
    N: "90",
    P: "42",
    K: "43",
    temperature: "20.87",
    humidity: "82",
    ph: "6.5",
    rainfall: "202.93",
  });

  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Disease detection states
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [diseaseResult, setDiseaseResult] = useState(null);
  const [diseaseError, setDiseaseError] = useState("");
  const [diseaseLoading, setDiseaseLoading] = useState(false);

  // Fertilizer guidance states
  const [fertilizerForm, setFertilizerForm] = useState({
    crop: "Rice",
    N: "40",
    P: "20",
    K: "35",
  });
  const [fertilizerResult, setFertilizerResult] = useState(null);
  const [fertilizerError, setFertilizerError] = useState("");
  const [fertilizerLoading, setFertilizerLoading] = useState(false);

  // Weather risk analysis states
  const [weatherForm, setWeatherForm] = useState({
    crop: "tomato",
    temperature: "39",
    humidity: "90",
    rainfall: "120",
  });
  const [weatherResult, setWeatherResult] = useState(null);
  const [weatherError, setWeatherError] = useState("");
  const [weatherLoading, setWeatherLoading] = useState(false);

  // Market price information
  const [marketFilters, setMarketFilters] = useState({
    state: "",
    market: "",
    commodity: "",
  });
  const [marketData, setMarketData] = useState(null);
  const [marketError, setMarketError] = useState("");
  const [marketLoading, setMarketLoading] = useState(false);


  useEffect(() => {
    fetch("http://127.0.0.1:8000/health")
      .then((response) => {
        if (!response.ok) throw new Error("Backend unavailable");
        return response.json();
      })
      .then((data) => setBackendStatus(data.status))
      .catch(() => setBackendStatus("Disconnected"));
  }, []);

  // Crop recommendation
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const recommendCrop = async (e) => {
    e.preventDefault();
    setResult("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/recommend-crop",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            Object.fromEntries(
              Object.entries(form).map(([key, value]) => [
                key,
                Number(value),
              ])
            )
          ),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to get recommendation");
      }

      setResult(data.recommended_crop);
    } catch (err) {
      setError(err.message || "Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  // Fertilizer guidance
  const handleFertilizerChange = (e) => {
    setFertilizerForm({
      ...fertilizerForm,
      [e.target.name]: e.target.value,
    });
  };

  const analyzeFertilizer = async (e) => {
    e.preventDefault();
    setFertilizerResult(null);
    setFertilizerError("");
    setFertilizerLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/fertilizer-guidance",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            crop: fertilizerForm.crop.trim(),
            N: Number(fertilizerForm.N),
            P: Number(fertilizerForm.P),
            K: Number(fertilizerForm.K),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to analyze nutrient status.");
      }

      setFertilizerResult(data);
    } catch (err) {
      setFertilizerError(err.message || "Unable to connect to backend.");
    } finally {
      setFertilizerLoading(false);
    }
  };


  // Weather risk analysis
  const handleWeatherChange = (e) => {
    setWeatherForm({
      ...weatherForm,
      [e.target.name]: e.target.value,
    });
  };

  const analyzeWeather = async (e) => {
    e.preventDefault();
    setWeatherResult(null);
    setWeatherError("");
    setWeatherLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/weather-risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop: weatherForm.crop.trim(),
          temperature: Number(weatherForm.temperature),
          humidity: Number(weatherForm.humidity),
          rainfall: Number(weatherForm.rainfall),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to analyze weather risk.");
      }

      setWeatherResult(data);
    } catch (err) {
      setWeatherError(err.message || "Unable to connect to backend.");
    } finally {
      setWeatherLoading(false);
    }
  };

  // Market price information
  const handleMarketFilterChange = (e) => {
    setMarketFilters({ ...marketFilters, [e.target.name]: e.target.value });
  };

  const fetchMarketPrices = async (e) => {
    e.preventDefault();
    setMarketLoading(true);
    setMarketError("");
    setMarketData(null);

    try {
      const params = new URLSearchParams();
      Object.entries(marketFilters).forEach(([key, value]) => {
        if (value.trim()) params.set(key, value.trim());
      });
      const query = params.toString();
      const url = `http://127.0.0.1:8000/market-prices${query ? `?${query}` : ""}`;
      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Unable to retrieve market prices.");
      }
      setMarketData(data);
    } catch (err) {
      setMarketError(err.message || "Unable to connect to backend.");
    } finally {
      setMarketLoading(false);
    }
  };

  // Select and validate leaf image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    setDiseaseResult(null);
    setDiseaseError("");
    setSelectedImage(null);
    setImagePreview("");

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setDiseaseError("Please select a JPG or PNG image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setDiseaseError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // Predict crop disease
  const detectDisease = async () => {
    if (!selectedImage) {
      setDiseaseError("Please upload a leaf image first.");
      return;
    }

    setDiseaseLoading(true);
    setDiseaseError("");
    setDiseaseResult(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedImage);

      const response = await fetch(
        "http://127.0.0.1:8000/predict-disease",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Disease prediction failed.");
      }

      setDiseaseResult(data);
    } catch (err) {
      setDiseaseError(err.message || "Unable to connect to backend.");
    } finally {
      setDiseaseLoading(false);
    }
  };

  const fields = [
    ["N", "Nitrogen (N)"],
    ["P", "Phosphorus (P)"],
    ["K", "Potassium (K)"],
    ["temperature", "Temperature (°C)"],
    ["humidity", "Humidity (%)"],
    ["ph", "Soil pH"],
    ["rainfall", "Rainfall (mm)"],
  ];

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="AgriSmart AI home">
          <span className="brand-mark">🌱</span>
          <span><strong>AgriSmart AI</strong><small>Smart farming assistant</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#crop-recommendation">Crop</a>
          <a href="#disease-detection">Disease</a>
          <a href="#weather-risk">Weather</a>
          <a href="#market-prices">Market Prices</a>
        </nav>
        <div className={`connection-pill ${backendStatus === "healthy" ? "is-online" : "is-offline"}`}>
          <span className="connection-dot"></span>
          API {backendStatus}
        </div>
      </header>

      <main className="container" id="home">
        <section className="welcome-hero">
          <div className="hero-copy">
            <span className="eyebrow">INTELLIGENT AGRICULTURAL DECISION SUPPORT</span>
            <h1>Grow smarter.<br /><span>Farm better.</span></h1>
            <p>Bring crop insights, plant health checks, weather risk signals and market information together in one place.</p>
            <div className="hero-actions">
              <a className="primary-link" href="#crop-recommendation">Explore AI tools <span>→</span></a>
              <a className="secondary-link" href="#market-prices">View market prices</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="sun-orb"></div>
            <div className="field field-back"></div>
            <div className="field field-front"></div>
            <div className="plant plant-one">🌾</div>
            <div className="plant plant-two">🌱</div>
            <div className="hero-stat"><span>AI-powered</span><strong>Farm insights</strong></div>
          </div>
        </section>

        <section className="overview-section" aria-labelledby="overview-title">
          <div className="section-heading">
            <div><span className="eyebrow">YOUR FARMING TOOLKIT</span><h2 id="overview-title">Everything you need to get started</h2></div>
            <span className="overview-status">5 integrated modules</span>
          </div>
          <div className="overview-grid">
            <a className="overview-card" href="#crop-recommendation"><span className="overview-icon">🌾</span><span className="overview-number">01</span><strong>Crop recommendation</strong><small>Find a crop match for soil inputs</small></a>
            <a className="overview-card" href="#disease-detection"><span className="overview-icon">🍃</span><span className="overview-number">02</span><strong>Disease detection</strong><small>Check a leaf image with AI</small></a>
            <a className="overview-card" href="#fertilizer-guidance"><span className="overview-icon">🧪</span><span className="overview-number">03</span><strong>Fertilizer guidance</strong><small>Review demonstration NPK status</small></a>
            <a className="overview-card" href="#weather-risk"><span className="overview-icon">🌦️</span><span className="overview-number">04</span><strong>Weather risk</strong><small>Explore rule-based risk signals</small></a>
            <a className="overview-card" href="#market-prices"><span className="overview-icon">📈</span><span className="overview-number">05</span><strong>Market prices</strong><small>Browse sample market records</small></a>
          </div>
        </section>

        <div className="status-banner">
          <span><span className="connection-dot"></span> Backend connection</span>
          <strong>{backendStatus}</strong>
        </div>

        {/* Crop Recommendation */}
        <section id="crop-recommendation" className="crop-section module-card">
          <h2>🌾 AI Crop Recommendation</h2>
          <p>Enter your soil and environmental values below.</p>

          <form onSubmit={recommendCrop}>
            <div className="form-grid">
              {fields.map(([name, label]) => (
                <label key={name}>
                  {label}
                  <input
                    type="number"
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    step="any"
                    required
                  />
                </label>
              ))}
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Analyzing..." : "Recommend Crop"}
            </button>
          </form>

          {result && (
            <div className="result">
              Recommended Crop: <strong>{result}</strong>
            </div>
          )}

          {error && <div className="error">{error}</div>}

          <small>
            Note: Recommendations are based on the trained dataset model.
            Verify local soil conditions before making farming decisions.
          </small>
        </section>

        {/* Crop Disease Detection */}
        <section id="disease-detection" className="crop-section disease-section module-card">
          <h2>🍃 AI Crop Disease Detection</h2>
          <p>
            Upload a crop leaf image to identify possible diseases using AI.
          </p>

          <div className="disease-upload">
            <label htmlFor="leaf-image">
              Select Leaf Image (JPG or PNG)
            </label>

            <input
              id="leaf-image"
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleImageChange}
            />

            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Selected crop leaf" />
              </div>
            )}

            <button
              type="button"
              onClick={detectDisease}
              disabled={!selectedImage || diseaseLoading}
            >
              {diseaseLoading ? "Analyzing Image..." : "Predict Disease"}
            </button>
          </div>

          {diseaseResult && (
            <div className="result disease-result">
              <h3>Prediction Result</h3>

              <p>
                Predicted Disease:{" "}
                <strong>{diseaseResult.predicted_disease}</strong>
              </p>

              <p>
                Model Confidence:{" "}
                <strong
                  className={
                    diseaseResult.confidence >= 80
                      ? "confidence-good"
                      : diseaseResult.confidence >= 60
                      ? "confidence-medium"
                      : "confidence-low"
                  }
                >
                  {diseaseResult.confidence}%
                </strong>
              </p>

              <p>
                {diseaseResult.confidence >= 80
                  ? "High confidence prediction. Please verify with field inspection."
                  : diseaseResult.confidence >= 60
                  ? "Moderate confidence. Try another clear image of a single leaf."
                  : "Low confidence! Please upload a clearer image showing one leaf."}
              </p>

              {(() => {
                const guidance = getDiseaseGuidance(
                  diseaseResult.predicted_disease
                );

                return (
                  <div className="guidance-section">
                    <h3>🌿 Disease Guidance</h3>

                    <p>
                      <strong>Status:</strong> {guidance.status}
                    </p>

                    <p>
                      <strong>Symptoms:</strong> {guidance.symptoms}
                    </p>

                    <p>
                      <strong>Recommended Action:</strong> {guidance.action}
                    </p>

                    <p>
                      <strong>Prevention:</strong> {guidance.prevention}
                    </p>
                  </div>
                );
              })()}

              <small>
                AI confidence is a prediction score, not a confirmed diagnosis.
                Guidance is general and should be verified with an agricultural
                expert before treatment.
              </small>
            </div>
          )}

          {diseaseError && <div className="error">{diseaseError}</div>}
        </section>

        {/* Fertilizer Guidance */}
        <section id="fertilizer-guidance" className="crop-section module-card">
          <h2>🧪 Fertilizer Guidance</h2>
          <p>Enter the crop name and soil NPK values to view demonstration nutrient status.</p>

          <form onSubmit={analyzeFertilizer}>
            <div className="form-grid">
              <label>
                Crop Name
                <input
                  type="text"
                  name="crop"
                  value={fertilizerForm.crop}
                  onChange={handleFertilizerChange}
                  required
                />
              </label>

              {[
                ["N", "Nitrogen (N)"],
                ["P", "Phosphorus (P)"],
                ["K", "Potassium (K)"],
              ].map(([name, label]) => (
                <label key={name}>
                  {label}
                  <input
                    type="number"
                    name={name}
                    min="0"
                    step="any"
                    value={fertilizerForm[name]}
                    onChange={handleFertilizerChange}
                    required
                  />
                </label>
              ))}
            </div>

            <button type="submit" disabled={fertilizerLoading}>
              {fertilizerLoading ? "Analyzing..." : "Analyze Nutrients"}
            </button>
          </form>

          {fertilizerResult && (
            <div className="result">
              <h3>Nutrient Status for {fertilizerResult.crop}</h3>
              {Object.entries(fertilizerResult.nutrient_status).map(
                ([nutrient, details]) => (
                  <p key={nutrient}>
                    <strong>{nutrient}:</strong> {details.value} — {details.status}
                  </p>
                )
              )}
              <small>{fertilizerResult.disclaimer}</small>
            </div>
          )}

          {fertilizerError && <div className="error">{fertilizerError}</div>}

          <small>
            Important: These are illustrative thresholds, not scientific fertilizer
            recommendations or dosage instructions. Use a laboratory soil test and
            local agricultural guidance before applying fertilizer.
          </small>
        </section>


        {/* Weather Risk Analysis */}
        <section id="weather-risk" className="crop-section module-card">
          <h2>🌦️ Weather Risk Analysis</h2>
          <p>Enter crop and weather conditions to check possible farming risks.</p>

          <form onSubmit={analyzeWeather}>
            <div className="form-grid">
              <label>
                Crop Name
                <input
                  type="text"
                  name="crop"
                  value={weatherForm.crop}
                  onChange={handleWeatherChange}
                  required
                />
              </label>

              {[
                ["temperature", "Temperature (°C)"],
                ["humidity", "Humidity (%)"],
                ["rainfall", "Rainfall (mm)"],
              ].map(([name, label]) => (
                <label key={name}>
                  {label}
                  <input
                    type="number"
                    name={name}
                    value={weatherForm[name]}
                    onChange={handleWeatherChange}
                    min="0"
                    step="any"
                    required
                  />
                </label>
              ))}
            </div>

            <button type="submit" disabled={weatherLoading}>
              {weatherLoading ? "Analyzing..." : "Analyze Weather Risk"}
            </button>
          </form>

          {weatherResult && (
            <div className="result">
              <h3>
                Weather Risk Level:{" "}
                <strong>{weatherResult.risk_level}</strong>
              </h3>

              <p>
                <strong>Crop:</strong> {weatherResult.crop}
              </p>

              <h4>Identified Risks</h4>
              {weatherResult.identified_risks?.length ? (
                <ul>
                  {weatherResult.identified_risks.map((risk, index) => (
                    <li key={index}>{risk}</li>
                  ))}
                </ul>
              ) : (
                <p>No risks were identified by the demonstration rules.</p>
              )}

              <h4>Recommendations</h4>
              <ul>
                {weatherResult.recommendations?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              {weatherResult.message && <p>{weatherResult.message}</p>}
              <small>{weatherResult.disclaimer}</small>
            </div>
          )}

          {weatherError && <div className="error">{weatherError}</div>}

          <small>
            Note: This is a rule-based demonstration, not a live weather forecast.
            Rainfall thresholds are illustrative and should be checked against
            local agricultural guidance.
          </small>
        </section>

        {/* Market Price Information */}
        <section id="market-prices" className="crop-section module-card">
          <h2>📈 Market Price Information</h2>
          <p>Filter the project's sample agricultural market-price records.</p>

          <form onSubmit={fetchMarketPrices}>
            <div className="form-grid">
              <label>
                State
                <select name="state" value={marketFilters.state} onChange={handleMarketFilterChange}>
                  <option value="">All States</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                </select>
              </label>
              <label>
                Market
                <select name="market" value={marketFilters.market} onChange={handleMarketFilterChange}>
                  <option value="">All Markets</option>
                  <option value="Vijayawada">Vijayawada</option>
                  <option value="Guntur">Guntur</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Warangal">Warangal</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Mysore">Mysore</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Coimbatore">Coimbatore</option>
                </select>
              </label>
              <label>
                Commodity
                <select name="commodity" value={marketFilters.commodity} onChange={handleMarketFilterChange}>
                  <option value="">All Commodities</option>
                  <option value="Rice">Rice</option>
                  <option value="Chilli">Chilli</option>
                  <option value="Maize">Maize</option>
                  <option value="Tomato">Tomato</option>
                  <option value="Cotton">Cotton</option>
                </select>
              </label>
            </div>
            <button type="submit" disabled={marketLoading}>
              {marketLoading ? "Loading Prices..." : "View Market Prices"}
            </button>
          </form>

          {marketData && (
            <div className="result">
              <h3>Market Price Results ({marketData.count})</h3>
              {marketData.prices.length ? (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        <th style={{ textAlign: "left", padding: "8px" }}>State</th>
                        <th style={{ textAlign: "left", padding: "8px" }}>Market</th>
                        <th style={{ textAlign: "left", padding: "8px" }}>Commodity</th>
                        <th style={{ textAlign: "left", padding: "8px" }}>Modal Price</th>
                        <th style={{ textAlign: "left", padding: "8px" }}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {marketData.prices.map((item, index) => (
                        <tr key={`${item.state}-${item.market}-${item.commodity}-${index}`}>
                          <td style={{ padding: "8px" }}>{item.state}</td>
                          <td style={{ padding: "8px" }}>{item.market}</td>
                          <td style={{ padding: "8px" }}>{item.commodity}</td>
                          <td style={{ padding: "8px" }}>{item.modal_price.toLocaleString("en-IN")}</td>
                          <td style={{ padding: "8px" }}>{item.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>No matching market-price records were found. Try clearing one or more filters.</p>
              )}
              <p>{marketData.message}</p>
              <small>{marketData.disclaimer}</small>
            </div>
          )}
          {marketError && <div className="error">{marketError}</div>}
          <small>These are sample CSV values dated 1 October 2026, not live or verified market rates. The dataset does not specify a price unit.</small>
        </section>

        {/* Other AI Modules */}
        <h2 className="features-heading">Explore the AgriSmart AI modules</h2>

        <div className="grid">
          <div className="feature">
            🌿
            <h3>Crop Disease Detection</h3>
            <p>Identify crop diseases using AI.</p>
          </div>

          <div className="feature">
            🌾
            <h3>Crop Recommendation</h3>
            <p>Find suitable crops based on soil conditions.</p>
          </div>

          <div className="feature">
            🧪
            <h3>Fertilizer Guidance</h3>
            <p>Understand soil nutrient information.</p>
          </div>

          <div className="feature">
            🌦️
            <h3>Weather Risk Analysis</h3>
            <p>Check possible weather-related risks.</p>
          </div>

          <div className="feature">
            📈
            <h3>Market Price Information</h3>
            <p>Explore agricultural market prices.</p>
          </div>
        </div>

        <footer className="site-footer">
          <div><strong>🌱 AgriSmart AI</strong><p>Technology-assisted insights for informed farming decisions.</p></div>
          <span>Educational prototype · Verify important decisions with local agricultural experts.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
