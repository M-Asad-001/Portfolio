window.catalog = [
      {
        name: "Object Detection & Tracking",
        repo: "object-detection-with-tracking",
        url: "https://github.com/Asad-Aziz-001/object-detection-with-tracking",
        demo: "",
        type: "Vision",
        tools: ["YOLOv8", "SORT", "Streamlit"],
        summary: "Detect objects in a photo or follow them across video frames and webcam feeds.",
        detail:
          "YOLOv8 draws a box around each detected object. SORT uses a Kalman filter to estimate its next position and compares overlapping boxes to keep the same tracking ID. Controls let you adjust the detection and matching thresholds.",
      },
      {
        name: "HearWise",
        repo: "HearWise",
        url: "https://github.com/Asad-Aziz-001/HearWise",
        demo: "https://huggingface.co/spaces/Asad-Aziz/HearWise",
        type: "Learning",
        tools: ["React", "Flask", "gTTS"],
        summary:
          "Practice listening through games that ask you to match rhymes or pick out words in background noise.",
        detail:
          "The app generates spoken prompts and adjusts the difficulty using accuracy and response time. Learners can review their progress in a dashboard and download a practice report.",
      },
      {
        name: "SolarSense AI",
        repo: "Solar-Power-Generation-Forecasting",
        url: "https://github.com/Asad-Aziz-001/Solar-Power-Generation-Forecasting",
        demo: "https://solar-generation-forecasting.streamlit.app/",
        type: "Prediction",
        tools: ["XGBoost", "LightGBM", "Pandas"],
        summary: "Forecast the next 15 to 60 minutes of solar output from power plant and weather sensor readings.",
        detail:
          "The pipeline combines recent power readings with time features. It compares forecasts with and without current solar irradiance data, then breaks down errors by power range.",
      },
      {
        name: "AI Text Summarizer",
        repo: "AI-Text-Summarizer",
        url: "https://github.com/Asad-Aziz-001/AI-Text-Summarizer",
        demo: "https://ai-text-summarizer-001.streamlit.app/",
        type: "Language",
        tools: ["T5-Small", "PyTorch", "Streamlit"],
        summary: "Turn a long passage into a short summary using a text generation model.",
        detail:
          "The app shows a live character count as you paste text. It runs T5-Small on the CPU and keeps the model in memory for the next request.",
      },
      {
        name: "Sentiment Dashboard",
        repo: "Sentiment-Analysis-Dashboard",
        url: "https://github.com/Asad-Aziz-001/Sentiment-Analysis-Dashboard",
        demo: "https://sentiment-analysis-dashboard-001.streamlit.app/",
        type: "Language",
        tools: ["NLTK", "VADER", "Plotly"],
        summary: "See how positive, neutral and negative reactions are distributed across a set of reviews.",
        detail:
          "Start with the sample movie reviews or upload a CSV file. The dashboard scores the text with VADER and charts the results. A separate input lets you test an individual comment.",
      },
      {
        name: "Next Word Predictor",
        repo: "Next-Word-Predictor",
        url: "https://github.com/Asad-Aziz-001/Next-Word-Predictor",
        demo: "https://next-word-predictor-001.streamlit.app/",
        type: "Language",
        tools: ["TensorFlow", "LSTM", "Streamlit"],
        summary: "Build a sentence one word at a time by choosing from five ranked suggestions.",
        detail:
          "A saved tokenizer converts the current phrase into a sequence for the recurrent model. The app ranks possible next words by probability and updates the suggestions after each selection.",
      },
      {
        name: "Traffic Volume Predictor",
        repo: "Traffic-Volume-Predictor",
        url: "https://github.com/Asad-Aziz-001/Traffic-Volume-Predictor",
        demo: "https://traffic-volume-predictor-001.streamlit.app/",
        type: "Prediction",
        tools: ["Random Forest", "scikit-learn", "Streamlit"],
        summary: "Estimate hourly traffic on an interstate under different weather and calendar conditions.",
        detail:
          "The model learns from historical traffic counts, the hour, the day and local weather. Change rainfall, snow or cloud coverage to see how the estimate shifts for a particular time.",
      },
      {
        name: "AI Pet Classifier",
        repo: "AI-Pet-Classifier",
        url: "https://github.com/Asad-Aziz-001/AI-Pet-Classifier",
        demo: "https://ai-pet-classifier.streamlit.app/",
        type: "Vision",
        tools: ["MobileNetV2", "TensorFlow", "Keras"],
        summary: "Upload a pet photo to compare the model’s confidence in a cat or dog classification.",
        detail:
          "A custom classification layer uses features learned by MobileNetV2 on ImageNet. The app processes a 160 × 160 RGB image, shows the raw score and flags uncertain predictions.",
      },
      {
        name: "Weather Trend Forecasting",
        repo: "Weather-Trend-Forecasting",
        url: "https://github.com/Asad-Aziz-001/Weather-Trend-Forecasting",
        demo: "",
        type: "Prediction",
        tools: ["ARIMA", "Isolation Forest", "Streamlit"],
        summary: "Explore historical temperature patterns and download forecasts for further analysis.",
        detail:
          "The data preparation step uses statistical checks and Isolation Forest to flag unusual readings. Seasonal heatmaps show how temperatures change over time, and an ARIMA model projects the series forward.",
      },
      {
        name: "Message Spam Detector",
        repo: "SMS-Spam-Detection",
        url: "https://github.com/Asad-Aziz-001/SMS-Spam-Detection",
        demo: "https://sms-spam-detection-001.streamlit.app/",
        type: "Language",
        tools: ["TF-IDF", "Logistic Regression", "Streamlit"],
        summary: "Check whether a text message or email resembles spam.",
        detail:
          "The pipeline converts messages into weighted word features. It compares Naive Bayes, logistic regression and support vector machines on labeled SMS data, tracking false alarms and missed spam.",
      },
      {
        name: "Iris Classification",
        repo: "Iris-Flower-Classification",
        url: "https://github.com/Asad-Aziz-001/Iris-Flower-Classification",
        demo: "https://iris-flower-classification-001.streamlit.app/",
        type: "Learning",
        tools: ["Random Forest", "SVM", "Streamlit"],
        summary: "Experiment with flower measurements to see how a classifier distinguishes three iris species.",
        detail:
          "Sliders control the length and width of the petals and sepals. The app shows a predicted species and confidence score, while the project compares three classification methods on the same dataset.",
      },
    ];

/* Profile and featured projects. The rest are in window.catalog. */
    window.portfolio = {
      name: "Asad Aziz",
      contactEmail: "asadaziz40p@gmail.com",
      github: "https://github.com/Asad-Aziz-001",
      linkedin: "https://www.linkedin.com/in/asad-aziz-ai/",
      resume: "https://drive.google.com/file/d/1dE6rh5c65ZtTBrJTsSfWX_YsgRtbs8Vb/view?usp=sharing",
      projects: [
        {
          name: "AI Scholar Hunt",
          type: "Scholarship discovery",
          repo: "AI-Scholar-Hunt",
          demo: "https://asad-aziz-ai-scholar-hunt.hf.space/",
          tools: ["Python", "Flask", "RAG", "SQLite"],
          summary: "A scholarship search and application planner for Pakistani students studying abroad.",
          detail:
            "For my final-year project, I built a search engine that ranks records from a local collection of 51 scholarships. A precise match opens the full record. A broader question brings up the three closest options.",
          extra:
            "Students can check eligibility, compare funding and deadlines, review their CV and track each application in one place.",
        },
        {
          name: "Sentellect",
          type: "Adaptive learning",
          repo: "Sentellect-Learning-Through-Emotions",
          demo: "https://asad-aziz-personalized-learning-through-emotions.hf.space/",
          tools: ["Flask", "SHAP", "Gemini", "SQLAlchemy"],
          summary:
            "A mathematics tutor that adjusts HSSC lessons to a student’s progress and questionnaire responses.",
          detail:
            "As lead developer and ML engineer, I built the Flask backend, trained and deployed the prediction model, and integrated the Gemini tutor. I worked with Zara Asif, who designed and built the interface.",
          extra:
            "SHAP charts show how individual responses influence the prediction. The platform uses that context to adapt practice questions and lesson difficulty.",
        },
        {
          name: "NeuroScan AI",
          type: "Brain MRI classification",
          repo: "Brain-Tumor-Detection-System",
          demo: "https://asad-aziz-brain-tumor-detection.hf.space/",
          tools: ["MobileNetV2", "PyTorch", "Grad-CAM", "Flask"],
          summary:
            "A four-class image classifier with heatmaps that show which parts of an MRI influenced the result.",
          detail:
            "I built a Flask app around a MobileNetV2 model to explore brain MRI classification. The interface displays the uploaded image beside a Grad-CAM overlay so users can examine the visual evidence behind a prediction.",
          extra:
            "The project README reports 95.7% validation accuracy on its dataset. The app can export a PDF report. The project is intended for research and model evaluation only.",
        },
        {
          name: "Smart Image Vision",
          type: "Vision and language",
          repo: "Smart-Image-Vision",
          demo: "https://smart-image-vision-001.streamlit.app/",
          tools: ["BLIP", "PyTorch", "KMeans", "Streamlit"],
          summary: "Upload a photo to generate a caption and identify its dominant colour.",
          detail:
            "The app sends an image to Salesforce’s BLIP captioning model. A second pipeline groups the pixels into three clusters with KMeans and picks the largest cluster.",
          extra:
            "The Streamlit interface pairs the caption with a colour name and RGB value, combining a language description with a measurable visual property.",
        },
      ],
    };
