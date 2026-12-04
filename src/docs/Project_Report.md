# AGRISMART AI
## An Intelligent AI-Based Agricultural Decision Support System

**A Project Report**

Submitted in partial fulfillment of the requirements for the award of the degree of

**BACHELOR OF TECHNOLOGY**

in

**COMPUTER SCIENCE AND ENGINEERING**

**Submitted by:**  
M. Raghupathinaidu

**Department of Computer Science and Engineering**  
**PSCMR College of Engineering and Technology**

**Academic Year: 2027–2028**

---

# ABSTRACT

Agriculture plays an important role in the economy and food security of India. Farmers face several challenges, including selecting suitable crops, identifying crop diseases, understanding soil nutrient conditions, managing weather-related risks, and accessing agricultural market-price information.

AgriSmart AI is an intelligent agricultural decision support system developed to address these challenges using Artificial Intelligence and Machine Learning techniques. The system provides five major modules: crop recommendation, crop disease detection, fertilizer guidance, weather risk analysis, and market price information.

The crop recommendation module uses a Random Forest machine learning algorithm to suggest suitable crops based on soil and environmental parameters such as nitrogen, phosphorus, potassium, temperature, humidity, pH, and rainfall. The crop disease detection module uses a MobileNetV2-based deep learning model to identify possible plant diseases from uploaded leaf images. The fertilizer guidance module displays illustrative nutrient status based on NPK values. The weather risk module uses predefined rules to identify possible agricultural risks, while the market price module displays agricultural price records from a sample dataset.

The system is developed using React.js for the frontend and Python FastAPI for the backend. Machine learning and deep learning models are integrated into the backend to provide predictions through application programming interfaces.

AgriSmart AI aims to provide farmers with an accessible and user-friendly digital platform that supports agricultural decision-making. The system can be further enhanced through live weather services, verified market data, validated fertilizer recommendations, multilingual support, and mobile application development.

**Keywords:** Artificial Intelligence, Machine Learning, Agriculture, Crop Recommendation, Crop Disease Detection, Random Forest, MobileNetV2, FastAPI.


# CHAPTER 1: INTRODUCTION

## 1.1 Introduction

Agriculture plays an important role in the economic and social development of India. Many farmers face challenges in selecting suitable crops, identifying plant diseases, understanding soil nutrient conditions, and making decisions based on weather and market information. These challenges can affect crop productivity and farmers’ income.

AgriSmart AI is an intelligent agricultural decision support system designed to assist farmers by providing useful information through Artificial Intelligence and Machine Learning technologies. The system combines crop recommendation, crop disease detection, fertilizer guidance, weather risk analysis, and market price information in a single platform.

The application uses a React-based frontend and a Python FastAPI backend. Machine Learning models are used for crop recommendation and plant disease detection, while rule-based logic is used for fertilizer guidance and weather risk analysis. Sample market price data is provided to demonstrate market information features.

The main aim of AgriSmart AI is to make agricultural information easier to understand and access through a simple, user-friendly interface.

## 1.2 Problem Statement

Farmers often depend on traditional knowledge and manual methods to make agricultural decisions. Identifying plant diseases at an early stage, selecting suitable crops based on soil conditions, and understanding weather-related risks can be difficult without proper technical support.

Agricultural information is also available through different sources, making it difficult for farmers to access everything in one place.

Therefore, there is a need for an integrated system that can provide crop recommendations, assist with plant disease identification, display basic nutrient guidance, analyze weather-related risks, and present market price information through a single platform.

## 1.3 Objectives of the Project

The main objectives of AgriSmart AI are:

1. To develop a user-friendly agricultural decision support system.
2. To recommend suitable crops based on soil nutrient values and environmental conditions.
3. To identify common plant diseases using image classification techniques.
4. To provide illustrative fertilizer guidance based on NPK nutrient values.
5. To analyze weather conditions and identify possible agricultural risks.
6. To display agricultural market price information using available data.
7. To develop a responsive web application that can be extended to mobile platforms.
8. To make agricultural information easier to access and understand.

## 1.4 Scope of the Project

The scope of AgriSmart AI includes five major modules:

- **Crop Recommendation:** Uses a trained Random Forest model to recommend crops based on nitrogen, phosphorus, potassium, temperature, humidity, soil pH, and rainfall values.
- **Crop Disease Detection:** Uses a trained CNN-based image classification model to identify supported plant disease categories from uploaded leaf images.
- **Fertilizer Guidance:** Provides illustrative nutrient status information based on NPK input values.
- **Weather Risk Analysis:** Uses predefined rules to identify possible risks based on temperature, humidity, rainfall, and crop type.
- **Market Price Information:** Displays sample agricultural market prices with filters for state, market, and commodity.

The current implementation is a web-based prototype. A mobile application, live weather integration, verified live market data, and sensor-based monitoring can be considered as future enhancements.

## 1.5 Existing System

In the existing approach, farmers may depend on traditional agricultural practices, manual disease identification, and information collected from different sources. Crop selection and nutrient-related decisions may require consultation with agricultural experts or local officers.

These approaches can involve delays and may not provide all relevant information through a single digital platform.

## 1.6 Proposed System

The proposed AgriSmart AI system integrates multiple agricultural support features into one web application. It uses Machine Learning models for crop recommendation and disease detection, along with rule-based modules for fertilizer guidance and weather risk analysis.

The system provides a common interface where users can enter soil and weather details, upload plant leaf images, and view available market price information.

The proposed system aims to improve access to agricultural information and support farmers in making more informed decisions. Its outputs are intended as decision-support information and should not replace professional agricultural advice.

## 1.7 Advantages of the Proposed System

1. Provides multiple agricultural support features in one platform.
2. Uses Machine Learning for crop recommendation and disease classification.
3. Offers a simple and responsive user interface.
4. Reduces the need to access separate applications for basic agricultural information.
5. Can be extended with mobile applications and live data sources.
6. Provides a foundation for future integration with IoT-based agricultural monitoring.

## 1.8 Limitations

1. Disease detection performance depends on image quality and the classes included in the training dataset.
2. Crop recommendations depend on the quality and coverage of the training dataset.
3. Fertilizer guidance currently uses illustrative thresholds and is not a validated fertilizer dosage recommendation.
4. Weather risk analysis is rule-based and does not provide an actual weather forecast.
5. Market prices currently use sample data and should not be treated as live market prices.


# CHAPTER 2: LITERATURE SURVEY

## 2.1 Introduction

A literature survey helps us understand existing research, methods, and technologies related to the proposed project. AgriSmart AI uses ideas from research in plant disease classification, crop recommendation, and machine learning. This chapter presents selected research works related to the project.

## 2.2 Plant Disease Detection Using Deep Learning

Mohanty, Hughes, and Salathé (2016) studied plant disease detection using deep learning techniques. Their research used the PlantVillage dataset to classify plant diseases from leaf images. They demonstrated that deep learning models can identify several plant disease categories from images under controlled conditions.

**Relevance to AgriSmart AI:** This research provides a foundation for the crop disease detection module, which uses a CNN-based image classification model trained on plant leaf images.

Reference: Mohanty, S. P., Hughes, D. P., and Salathé, M. (2016). *Using Deep Learning for Image-Based Plant Disease Detection*. Frontiers in Plant Science.

DOI: https://doi.org/10.3389/fpls.2016.01419

## 2.3 PlantDoc: A Dataset for Visual Plant Disease Detection

The PlantDoc research introduced a dataset containing images of plant leaves collected in more natural environments. Unlike images captured under controlled backgrounds, real-world images may contain complex backgrounds, different lighting conditions, and variations in image quality.

**Relevance to AgriSmart AI:** This work highlights the importance of testing disease detection models using real-world leaf images, not only images from controlled datasets. It also helps identify a possible future improvement for the disease detection module.

Reference: Singh, D., Jain, N., Jain, P., Kayal, P., Kumawat, S., and Batra, N. (2020). *PlantDoc: A Dataset for Visual Plant Disease Detection*. arXiv.

Reference link: https://arxiv.org/abs/1911.10317

## 2.4 Random Forest Algorithm

Breiman (2001) introduced Random Forest, an ensemble learning method that combines multiple decision trees to improve prediction performance. It can be used for classification and regression tasks and is suitable for datasets containing multiple input features.

**Relevance to AgriSmart AI:** The crop recommendation module uses a Random Forest classifier to predict a suitable crop based on soil nutrients and environmental conditions such as temperature, humidity, pH, and rainfall.

Reference: Breiman, L. (2001). *Random Forests*. Machine Learning, 45, 5–32.

DOI: https://doi.org/10.1023/A:1010933404324

## 2.5 Summary of the Literature Survey

The selected research works provide a foundation for the major Machine Learning components of AgriSmart AI.

1. Research on deep learning demonstrates the use of image classification for plant disease detection.
2. PlantDoc highlights the challenges of identifying diseases from images captured in natural environments.
3. Random Forest research provides a basis for applying ensemble learning to crop recommendation.

These studies support the selection of CNN-based image classification and Random Forest classification for the proposed system. AgriSmart AI combines these techniques with additional rule-based agricultural support modules in a single web application.


# CHAPTER 3: SYSTEM ANALYSIS

## 3.1 Introduction

System analysis is the process of studying the requirements, existing approaches, and proposed features of a project. It helps identify the system's functional requirements, non-functional requirements, and technical feasibility.

AgriSmart AI is designed as an integrated agricultural decision support system that provides crop recommendation, plant disease detection, fertilizer guidance, weather risk analysis, and market price information.

## 3.2 Existing System

In the existing system, farmers often use traditional agricultural knowledge, manual observation, and separate sources of information for crop selection, disease identification, fertilizer decisions, weather information, and market prices.

Some digital agricultural applications provide individual services, but accessing multiple features may require using different platforms.

### 3.2.1 Disadvantages of the Existing System

1. Agricultural information may be scattered across different sources.
2. Manual identification of plant diseases can be difficult.
3. Crop selection may not always consider multiple soil and environmental parameters.
4. Accessing timely agricultural information may be challenging.
5. Farmers may require expert assistance for several agricultural decisions.

## 3.3 Proposed System

AgriSmart AI combines five agricultural support modules into a single web application.

The system accepts soil parameters, weather details, and plant leaf images from the user. It processes these inputs using trained Machine Learning models or predefined rules and displays the corresponding results.

### 3.3.1 Advantages of the Proposed System

1. Integrates multiple agricultural support modules.
2. Uses a Random Forest model for crop recommendation.
3. Uses a CNN-based model for plant disease classification.
4. Provides illustrative NPK-based fertilizer guidance.
5. Identifies possible weather risks using predefined rules.
6. Displays agricultural market information from the available dataset.
7. Provides a responsive and user-friendly interface.

## 3.4 Functional Requirements

Functional requirements describe the operations that the system must perform.

1. **Crop Recommendation:** The system must accept N, P, K, temperature, humidity, pH, and rainfall values and return a crop prediction.
2. **Disease Detection:** The system must allow users to upload a leaf image and display the predicted disease class and confidence score.
3. **Fertilizer Guidance:** The system must accept crop name and NPK values and display the illustrative nutrient status.
4. **Weather Risk Analysis:** The system must accept crop and weather details and display identified risks and recommendations.
5. **Market Price Information:** The system must display available market records and support filtering by state, market, and commodity.
6. **Backend Status:** The frontend must be able to check whether the backend service is available.

## 3.5 Non-Functional Requirements

Non-functional requirements describe the quality and operational characteristics of the system.

1. **Usability:** The application should provide a simple and understandable interface.
2. **Performance:** The system should process normal user requests within a reasonable time.
3. **Reliability:** The application should handle invalid inputs and service errors appropriately.
4. **Maintainability:** The frontend, backend, and Machine Learning models should be organized into separate components.
5. **Scalability:** The system should support future additions such as mobile applications and external data services.
6. **Compatibility:** The web application should work on commonly used modern browsers and different screen sizes.

## 3.6 Hardware Requirements

The following hardware is sufficient for developing and running the current software prototype:

- Computer or laptop.
- Minimum 8 GB RAM recommended.
- Modern multi-core processor.
- Sufficient storage for datasets, models, and project files.
- Internet connection for downloading dependencies and datasets.

## 3.7 Software Requirements

The software and technologies used in the project include:

| Software / Technology | Purpose |
|---|---|
| Windows 11 / Ubuntu WSL | Development environment |
| Python | Backend and Machine Learning |
| TensorFlow / Keras | Disease detection model |
| Scikit-learn | Crop recommendation model |
| FastAPI | Backend API development |
| React.js | Frontend development |
| HTML, CSS, JavaScript | User interface |
| VS Code | Code editor |
| Git | Version control (if used) |

## 3.8 Feasibility Study

A feasibility study evaluates whether the proposed system can be developed and used with the available resources.

### 3.8.1 Technical Feasibility

The project uses commonly available technologies such as Python, React.js, FastAPI, TensorFlow, and Scikit-learn. These technologies support the development of the required web application and Machine Learning modules.

### 3.8.2 Economic Feasibility

The project can be developed using open-source software and publicly available datasets. Therefore, the initial development cost can be kept low. No dedicated agricultural hardware is required for the current software prototype.

### 3.8.3 Operational Feasibility

The application provides a simple interface for entering agricultural information and viewing results. Its modules are designed to make basic agricultural decision-support information easier to access.

## 3.9 Summary

This chapter discussed the existing system, proposed system, functional and non-functional requirements, hardware and software requirements, and feasibility of AgriSmart AI. The analysis indicates that the proposed software prototype can be developed using the selected technologies and available resources.


# CHAPTER 4: SYSTEM DESIGN

## 4.1 Introduction

System design describes the overall structure and working process of the proposed application. It explains how the frontend, backend, Machine Learning models, and datasets interact to provide agricultural support services.

AgriSmart AI follows a modular architecture in which each agricultural feature is developed as a separate module and connected through backend APIs.

## 4.2 System Architecture

The system follows a client-server architecture consisting of the following major components:

1. **User Interface:** Developed using React.js, it allows users to enter agricultural details, upload leaf images, and view results.
2. **Backend API:** Developed using Python FastAPI, it receives frontend requests, validates inputs, and processes requests.
3. **Machine Learning Models:** The Random Forest model handles crop recommendation, while the CNN-based model handles plant disease classification.
4. **Rule-Based Modules:** Predefined logic is used for fertilizer guidance and weather risk analysis.
5. **Dataset:** The system uses agricultural datasets and sample market price records.

### 4.2.1 Architecture Diagram

The following diagram represents the logical architecture of AgriSmart AI:

```text
                  FARMER / USER
                        |
                        v
              REACT.JS FRONTEND
                        |
                        v
                FASTAPI BACKEND
                        |
        +---------------+----------------+
        |               |                |
        v               v                v
  CROP MODEL       DISEASE MODEL    RULE-BASED LOGIC
  Random Forest    CNN / Keras      Fertilizer Guidance
                                    Weather Risk Analysis
        |               |                |
        +---------------+----------------+
                        |
                        v
               MARKET PRICE DATA
                        |
                        v
                 RESULTS DISPLAY
                        |
                        v
                  FARMER / USER
```

## 4.3 Module Design

The system consists of five major modules.

### 4.3.1 Crop Recommendation Module

This module recommends suitable crops based on soil and environmental parameters.

**Input Parameters:**
- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)
- Temperature
- Humidity
- Soil pH
- Rainfall

**Processing:** The input values are passed to a trained Random Forest classification model.

**Output:** The system displays the predicted crop name.

### 4.3.2 Crop Disease Detection Module

This module identifies supported plant disease categories from uploaded leaf images.

**Input:** An image of a plant leaf.

**Processing:**
1. The user uploads a leaf image.
2. The image is converted into RGB format.
3. The image is resized to 224 × 224 pixels.
4. The trained CNN-based model processes the image.
5. The predicted class and confidence score are obtained.

**Output:** The predicted disease class and confidence score are displayed with general educational guidance.

### 4.3.3 Fertilizer Guidance Module

This module provides illustrative nutrient status information based on nitrogen, phosphorus, and potassium values.

**Input Parameters:**
- Crop name
- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)

**Processing:** The entered values are compared with predefined demonstration thresholds.

**Output:** The system displays the nutrient status for each input.

*Note: The current thresholds are illustrative and are not scientifically validated fertilizer dosage recommendations.*

### 4.3.4 Weather Risk Analysis Module

This module identifies possible agricultural risks using crop and weather details.

**Input Parameters:**
- Crop name
- Temperature
- Humidity
- Rainfall

**Processing:** The system applies predefined general and crop-specific rules to identify possible risks.

**Output:** The system displays a risk level, identified risks, and general recommendations.

*Note: This module is rule-based and does not provide an actual weather forecast.*

### 4.3.5 Market Price Information Module

This module displays agricultural market price information from the available CSV dataset.

**Input / Filters:**
- State
- Market
- Commodity

**Processing:** The backend filters the available market records based on the selected values.

**Output:** The system displays the state, market, commodity, modal price, and date.

*Note: The current records are sample data and do not represent verified live market prices.*

## 4.4 Data Flow Design

The general data flow of the application is:

1. The user opens the AgriSmart AI web application.
2. The user selects an agricultural module.
3. The user enters the required information or uploads an image.
4. The frontend sends the request to the FastAPI backend.
5. The backend validates the request and invokes the relevant model or processing logic.
6. The processed result is returned to the frontend.
7. The frontend displays the result to the user.

## 4.5 Database and Dataset Design

The current prototype uses trained model files and CSV datasets rather than a fully integrated PostgreSQL database.

The major data resources include:

- PlantVillage dataset for plant disease classification.
- Crop Recommendation dataset for crop prediction.
- Market price CSV file for demonstration of market information.
- Saved model files for prediction.

PostgreSQL integration can be considered as a future enhancement for storing user information, prediction history, and agricultural records.

## 4.6 Technology Design

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Python FastAPI |
| Disease Detection | TensorFlow / Keras |
| Crop Recommendation | Scikit-learn Random Forest |
| Data Processing | NumPy and Pandas |
| Model Storage | Pickle and Keras model files |
| Dataset Storage | CSV and image folders |
| Development Tool | Visual Studio Code |

## 4.7 Summary

This chapter explained the architecture, modules, data flow, datasets, and technologies used in AgriSmart AI. The modular design makes it easier to maintain the existing features and add new agricultural services in the future.


# CHAPTER 5: IMPLEMENTATION

## 5.1 Introduction

Implementation is the process of converting the proposed system design into a working application. AgriSmart AI was developed using Python, React.js, FastAPI, TensorFlow, and Scikit-learn.

The implementation was divided into frontend development, backend development, Machine Learning model development, and integration of the agricultural modules.

## 5.2 Development Environment

The project was developed using the following environment:

- Operating System: Windows 11 with Ubuntu WSL2.
- Code Editor: Visual Studio Code.
- Programming Language: Python and JavaScript.
- Frontend Framework: React.js.
- Backend Framework: FastAPI.
- Machine Learning Libraries: TensorFlow, Keras, and Scikit-learn.
- Data Processing Libraries: NumPy and Pandas.

## 5.3 Crop Recommendation Model Implementation

The crop recommendation module was developed using the Crop Recommendation dataset.

### 5.3.1 Dataset Preparation

The dataset contains the following input features:

- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)
- Temperature
- Humidity
- Soil pH
- Rainfall

The target column represents the crop label.

The dataset contains 2,200 records representing 22 crop categories. It was checked for missing values before model training.

### 5.3.2 Model Training

A Random Forest classifier was selected for crop classification.

The dataset was divided into training and testing sets using an 80:20 split with stratification. A Label Encoder was used to convert crop names into numerical labels.

The model was trained using 200 decision trees with a fixed random state.

### 5.3.3 Model Evaluation

The trained model achieved a reported test accuracy of **99.55%** on 440 test samples.

This result represents performance on the selected dataset split and does not guarantee the same accuracy under real-world agricultural conditions.

### 5.3.4 Model Saving

The trained model and label encoder were saved in the `models` directory:

- `crop_recommendation_model.pkl`
- `crop_label_encoder.pkl`

## 5.4 Crop Disease Detection Model Implementation

The crop disease detection module was developed using the PlantVillage image dataset.

### 5.4.1 Dataset Preparation

The dataset contains plant leaf images belonging to multiple healthy and diseased categories. The images were organized into training, validation, and testing folders.

The images were resized to 224 × 224 pixels to match the model input size.

### 5.4.2 Model Development

A MobileNetV2-based transfer learning approach was used for image classification.

The implementation included:

1. Loading the MobileNetV2 architecture with ImageNet weights.
2. Freezing the base model during the initial training stage.
3. Adding classification layers for the supported disease categories.
4. Applying image augmentation during training.
5. Fine-tuning selected layers to improve classification performance.

### 5.4.3 Model Evaluation

The trained disease detection model achieved a reported test accuracy of **97.04%** on the selected test dataset.

The result is based on the project dataset split. Further testing with independent field images is necessary to evaluate real-world performance.

### 5.4.4 Model Saving

The trained model and class names were saved in the `models` directory:

- `agri_disease_model.keras`
- `best_model.keras`
- `class_names.json`

## 5.5 Fertilizer Guidance Implementation

The fertilizer guidance module was implemented using Python-based rule logic.

The user enters the crop name and NPK nutrient values. The backend compares the entered values with predefined demonstration thresholds and returns the corresponding nutrient status.

The frontend displays the result in a readable format.

The current implementation is intended for demonstration and does not provide validated fertilizer quantities or professional soil-test interpretation.

## 5.6 Weather Risk Analysis Implementation

The weather risk analysis module was implemented using predefined conditions in Python.

The user enters the crop name, temperature, humidity, and rainfall values.

The backend evaluates general and crop-specific rules to identify possible risks. It then assigns a risk level based on the number of identified conditions and returns general recommendations.

The module is rule-based and does not use a trained weather prediction model or live weather service.

## 5.7 Market Price Information Implementation

The market price module was implemented using a CSV file containing sample agricultural market records.

The backend reads the available records and filters them based on the selected state, market, and commodity.

The frontend displays the filtered records in a table containing the state, market, commodity, modal price, and date.

The current dataset is used for demonstration. Live market data integration is planned as a future enhancement.

## 5.8 Backend Implementation

The backend was developed using FastAPI.

The backend is responsible for:

1. Receiving requests from the frontend.
2. Validating user input.
3. Loading the required Machine Learning models.
4. Processing crop and disease prediction requests.
5. Executing fertilizer and weather rule-based logic.
6. Retrieving and filtering market price records.
7. Returning results in JSON format.

The backend provides separate API endpoints for the different modules.

## 5.9 Frontend Implementation

The frontend was developed using React.js, HTML, CSS, and JavaScript.

The user interface contains:

- Project introduction and dashboard.
- Crop recommendation form.
- Crop disease image upload section.
- Fertilizer guidance form.
- Weather risk analysis form.
- Market price information section.

The frontend communicates with the FastAPI backend using HTTP requests and displays the returned results.

Responsive CSS was used to support different screen sizes, including desktop, tablet, and mobile browsers.

## 5.10 System Integration

After developing the individual components, the frontend and backend were integrated.

The React frontend sends requests to the corresponding FastAPI endpoints. The backend processes each request and returns the result to the frontend.

The integrated system was tested using sample inputs and uploaded images to verify that the modules communicate correctly.

## 5.11 Summary

This chapter described the implementation of the AgriSmart AI application. It covered dataset preparation, model training, model evaluation, backend development, frontend development, and integration of all five agricultural support modules.


# CHAPTER 6: TESTING AND RESULTS

## 6.1 Introduction

Software testing is performed to verify that an application works as expected and that its components communicate correctly. AgriSmart AI was tested by checking individual modules and their integration with the frontend and backend.

The testing process focused on input validation, model predictions, image uploads, rule-based outputs, market data filtering, and user interface behavior.

## 6.2 Testing Environment

The application was tested using the following environment:

- Frontend: React.js
- Backend: Python FastAPI
- API Testing Tool: Swagger UI
- Browser: Google Chrome
- Development Tool: Visual Studio Code
- Operating System: Windows 11 with Ubuntu WSL2

## 6.3 Unit Testing

Unit testing was performed on the individual modules to check whether each component produced the expected type of output.

| Test ID | Module | Test Description | Expected Result |
|---|---|---|---|
| UT-01 | Crop Recommendation | Enter valid soil and weather values | Predicted crop is displayed |
| UT-02 | Disease Detection | Upload a valid leaf image | Predicted class and confidence are displayed |
| UT-03 | Fertilizer Guidance | Enter crop name and NPK values | Nutrient status is displayed |
| UT-04 | Weather Risk | Enter crop and weather values | Risk level and identified risks are displayed |
| UT-05 | Market Price | Select state, market, and commodity | Matching market records are displayed |

## 6.4 Integration Testing

Integration testing was performed to verify communication between the React frontend and FastAPI backend.

The frontend sends requests to the backend API endpoints. The backend processes the requests and returns JSON responses.

The following operations were checked:

1. Backend health status checking.
2. Crop recommendation request and response.
3. Plant disease image upload and prediction.
4. Fertilizer guidance request and response.
5. Weather risk analysis request and response.
6. Market price filtering and result display.

## 6.5 Model Performance Results

### 6.5.1 Crop Recommendation Model

The Random Forest crop recommendation model achieved the following reported result:

| Metric | Result |
|---|---:|
| Test Dataset Size | 440 samples |
| Reported Test Accuracy | 99.55% |

The model was evaluated using the selected test split of the Crop Recommendation dataset.

### 6.5.2 Crop Disease Detection Model

The MobileNetV2-based disease detection model achieved the following reported result:

| Metric | Result |
|---|---:|
| Reported Test Accuracy | 97.04% |
| Input Image Size | 224 × 224 pixels |
| Number of Classes | 38 |

The result represents performance on the selected test dataset. Additional evaluation using independent field images is required to understand real-world performance.

## 6.6 Functional Testing Results

The following functional checks were performed during frontend and backend integration:

| Test ID | Module | Test Performed | Observed Result |
|---|---|---|---|
| FT-01 | Crop Recommendation | Submitted soil and environmental values | Crop prediction displayed |
| FT-02 | Disease Detection | Uploaded a leaf image | Disease class and confidence displayed |
| FT-03 | Fertilizer Guidance | Submitted NPK values | Nutrient status displayed |
| FT-04 | Weather Risk | Submitted weather values | Risk level and recommendations displayed |
| FT-05 | Market Price | Applied market filters | Market records displayed |

## 6.7 Responsive Interface Testing

The web application was checked at different screen sizes.

| Device Category | Screen Width Tested | Observation |
|---|---:|---|
| Mobile | 390 px | Layout and forms fit the screen |
| Tablet | 768 px | Modules and market table were displayed |
| Laptop | 1024 px | Dashboard and forms were displayed correctly |
| Desktop | 1366 px | Dashboard layout was displayed correctly |

The interface was reviewed for layout alignment, form usability, and horizontal overflow.

## 6.8 Results and Discussion

The completed prototype integrates five agricultural support modules into one web application.

The crop recommendation model achieved a reported test accuracy of 99.55%, while the disease detection model achieved a reported test accuracy of 97.04% on their respective test datasets.

The fertilizer guidance and weather risk modules successfully displayed results using their predefined demonstration rules. The market price module displayed records from the available sample dataset.

The integrated frontend and backend were tested using sample inputs, image uploads, and API requests. The interface was also reviewed at mobile, tablet, laptop, and desktop screen sizes.

The reported model accuracies should be interpreted in the context of the datasets and test splits used. They do not guarantee equivalent performance in real agricultural environments.

## 6.9 Limitations Observed During Testing

1. Disease predictions may be incorrect for unclear images or images captured in different environments.
2. Model confidence scores do not guarantee prediction correctness.
3. Fertilizer guidance uses illustrative thresholds rather than validated agronomic recommendations.
4. Weather risk analysis is based on predefined rules and is not a live forecast.
5. Market price information is based on sample records rather than verified live prices.
6. Additional testing with real farm data is required before practical agricultural use.

## 6.10 Summary

This chapter presented the testing process and results of AgriSmart AI. Individual modules, frontend-backend integration, model performance, and responsive interface behavior were reviewed. The testing results indicate that the current prototype's main features are operational, while further real-world validation and data integration are required.


# CHAPTER 7: CONCLUSION AND FUTURE ENHANCEMENTS

## 7.1 Conclusion

AgriSmart AI is an AI-based agricultural decision support system developed to bring multiple agricultural support features into a single web application.

The project integrates five major modules: crop recommendation, crop disease detection, fertilizer guidance, weather risk analysis, and market price information.

The crop recommendation module uses a Random Forest classification model to suggest suitable crops based on soil nutrients and environmental parameters. The crop disease detection module uses a MobileNetV2-based image classification model to identify supported plant disease categories from uploaded leaf images.

The fertilizer guidance and weather risk analysis modules use predefined rules to provide illustrative information. The market price module displays records from a sample dataset.

The project demonstrates how Machine Learning and web technologies can be combined to develop an accessible agricultural support platform. The reported model test accuracies were 99.55% for crop recommendation and 97.04% for disease detection on their respective test datasets.

Overall, the current prototype provides a foundation for developing more advanced agricultural decision support applications. Further testing with real-world data and expert validation are necessary before using its outputs for actual farming decisions.

## 7.2 Future Enhancements

The following improvements can be considered in future versions of AgriSmart AI:

1. **Mobile Application:** Develop a Flutter-based mobile application to make the system accessible through smartphones.
2. **Telugu Language Support:** Add Telugu language support to make the application easier to use for local farmers.
3. **Live Weather Integration:** Integrate reliable weather APIs to provide current weather conditions and forecasts.
4. **Live Market Prices:** Connect to verified agricultural market data sources such as Agmarknet.
5. **Improved Disease Detection:** Train and validate the disease detection model using additional real-world plant images.
6. **Expert-Validated Fertilizer Guidance:** Use soil-test information and verified agricultural recommendations to provide more reliable nutrient guidance.
7. **Database Integration:** Integrate PostgreSQL to store user details, prediction history, and agricultural records.
8. **IoT Integration:** Add sensors such as soil moisture and temperature sensors using ESP32 for real-time field monitoring.
9. **Farmer Assistance Chatbot:** Develop an AI-based chatbot to answer general agricultural questions.
10. **Model Improvement:** Evaluate the models using independent datasets and improve their reliability under different field conditions.

## 7.3 Final Remarks

AgriSmart AI demonstrates the potential of Artificial Intelligence and Machine Learning in supporting agricultural activities. By combining different agricultural features in one platform, the project aims to make useful information easier to access.

The proposed future enhancements can help transform the current prototype into a more comprehensive agricultural decision support system.

# REFERENCES

1. Mohanty, S. P., Hughes, D. P., and Salathé, M. (2016). “Using Deep Learning for Image-Based Plant Disease Detection.” *Frontiers in Plant Science*, Volume 7. https://doi.org/10.3389/fpls.2016.01419

2. Singh, D., Jain, N., Jain, P., Kayal, P., Kumawat, S., and Batra, N. (2020). “PlantDoc: A Dataset for Visual Plant Disease Detection.” arXiv. https://arxiv.org/abs/1911.10317

3. Breiman, L. (2001). “Random Forests.” *Machine Learning*, Volume 45, pages 5–32. https://doi.org/10.1023/A:1010933404324

4. PlantVillage Dataset. GitHub Repository. https://github.com/spMohanty/PlantVillage-Dataset

5. Crop Recommendation Dataset. Kaggle. https://www.kaggle.com/datasets/atharvaingle/crop-recommendation-dataset

6. TensorFlow Documentation. https://www.tensorflow.org/

7. Scikit-learn Documentation. https://scikit-learn.org/

8. FastAPI Documentation. https://fastapi.tiangolo.com/

9. React Documentation. https://react.dev/

10. Agmarknet – Agricultural Marketing Information Network. https://agmarknet.gov.in/

