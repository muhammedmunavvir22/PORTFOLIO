import { assetPath } from "./paths";
export const email = "muhammedmunavvir22@gmail.com";
export const education = {
  college: "",
  university: "",
  period: "",
  coursework: "",
  certifications: [] as string[],
};
export const skills: Record<string, [string, string][]> = {
  Programming: [
    ["Python", "python"],
    ["SQL", "postgresql"],
    ["JavaScript", "javascript"],
    ["R", "r"],
  ],
  "Artificial Intelligence": [
    ["Large Language Models", "ollama"],
    ["Agentic AI", "robotframework"],
    ["Prompt Engineering", "markdown"],
    ["RAG", "databricks"],
    ["MCP", "modelcontextprotocol"],
  ],
  "Machine Learning": [
    "Scikit-learn",
    "TensorFlow",
    "PyTorch",
    "Pandas",
    "NumPy",
  ].map((x) => [x, x.toLowerCase().replace("-", "")]),
  "Computer Vision": [
    ["OpenCV", "opencv"],
    ["YOLO", "ultralytics"],
    ["Image Processing", "opencv"],
  ],
  "AI Agent Frameworks": [
    ["LangChain", "langchain"],
    ["LangGraph", "langgraph"],
    ["CrewAI", "crewai"],
    ["Pydantic AI", "pydantic"],
  ],
  "Backend and APIs": [
    ["FastAPI", "fastapi"],
    ["Flask", "flask"],
    ["Django", "django"],
    ["REST APIs", "swagger"],
  ],
  "Developer Tools": [
    ["Git", "git"],
    ["GitHub", "github"],
    ["VS Code", "vscodium"],
    ["Jupyter Notebook", "jupyter"],
    ["Docker", "docker"],
  ],
};
export const confirmed: string[] = [];
export const projects = [
  {
    slug: "forecasting",
    title: "Cryptocurrency Price Prediction",
    tags: "Machine Learning / Data Science / Predictive Analytics",
    image: assetPath("/1.png"),
    github: "",
    demo: "",
    status: "",
    overview:
      "An exploration of cryptocurrency price forecasting using historical market data and technical indicators.",
    problem:
      "Rapid shifts in volatility can make patterns learnt from earlier prices unreliable.",
    solution:
      "Compare forecasts based on recent price history with a baseline that carries forward the last known price.",
    flow: ["Market history", "Indicators", "Regression", "Forecast"],
    data: "Use time-ordered historical prices. Reserve the most recent observations for testing and fit transformations on earlier periods only.",
    method:
      "Frame the next closing price as a regression target. Lagged prices and rolling averages describe recent movement.",
    steps:
      "Align timestamps, build indicators from past observations and retrain on successive windows before forecasting the next interval.",
    evaluation:
      "Compare mean absolute error against the baseline across multiple time windows.",
    limits: "Unexpected events can change prices independently of past trends.",
    future:
      "Explore uncertainty intervals and measure how often observed prices fall inside them.",
  },
  {
    slug: "uber-ride-cancellation",
    title: "Uber Ride Cancellation Prediction",
    tags: "Machine Learning / Data Science / Predictive Analytics",
    image: assetPath("/uber.png"),
    github: "", // Add the repository URL here to enable the button.
    demo: "",
    status: "",
    summary:
      "Comparing classification models to predict ride cancellations from booking time, vehicle type and customer behaviour.",
    overview:
      "A machine learning project designed to predict Uber ride cancellations by analysing historical booking data, customer behaviour, vehicle types and temporal patterns. The project compares multiple classification algorithms to identify cancellation patterns and support data-driven ride management decisions.",
    problem:
      "Which bookings are likely to be cancelled? The prediction needs to use only information available when a customer requests a ride.",
    solution:
      "Estimate cancellation risk for each booking and examine how patterns differ between customer and driver cancellations.",
    flow: [
      "Booking history",
      "Preprocessing",
      "Classification",
      "Risk estimate",
    ],
    data: "Historical Uber bookings include booking times, vehicle types and ride outcomes. The outcome defines the binary target. A cancellation by either the customer or the driver counts as a positive example.",
    steps:
      "Check for duplicate bookings, standardise timestamps and vehicle labels, and separate records with unknown outcomes. Fit missing-value handling on the training data only.",
    analysis:
      "Plot cancellation rates alongside booking volumes by hour, weekday and vehicle type. Separate customer and driver trends to see which group accounts for changes over time.",
    features:
      "Extract hour and weekday from booking time and encode vehicle type. Calculate customer history from earlier bookings only. Exclude cancellation reasons and other information recorded after the request.",
    method:
      "Use Logistic Regression as a baseline for binary classification. Compare Random Forest and XGBoost on the same data to test whether interactions between booking features improve predictions.",
    evaluation:
      "Hold out the latest bookings for testing. Compare accuracy, precision, recall, F1-score and ROC-AUC across all three models. Examine how the decision threshold changes the balance between missed cancellations and false alerts.",
    tools:
      "Python, Pandas, NumPy, Scikit-learn, XGBoost, Matplotlib, Seaborn and Jupyter Notebook",
    limits:
      "A single cancellation label combines different customer and driver decisions. Seasonal shifts and missing booking details can also affect predictions.",
    future:
      "Evaluate separate models for customer and driver cancellations and test whether risk estimates remain reliable across different time periods.",
  },
];
export const expertise = [
  [
    "Artificial Intelligence",
    "Exploring intelligent systems and practical AI-powered applications.",
  ],
  [
    "Agentic AI",
    "Autonomous AI agents, multi-agent architectures, tool integration and intelligent workflows.",
  ],
  [
    "Machine Learning",
    "Predictive modelling, classification, regression and model evaluation.",
  ],
  [
    "Computer Vision",
    "Object detection, image processing and visual recognition systems.",
  ],
  [
    "Data Science",
    "Data preprocessing, exploratory data analysis, visualization and predictive analytics.",
  ],
  [
    "AI Automation",
    "Intelligent workflows, API integration and automation of repetitive business processes.",
  ],
];
