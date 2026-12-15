# FraudLens 🔍
### Intelligent Credit Card Fraud Detection Using Machine Learning

FraudLens is a machine learning-powered fraud detection application designed to identify potentially fraudulent financial transactions using supervised learning algorithms.

The project combines machine learning models with a FastAPI backend and a React frontend to create an interactive transaction analysis system.

## ✨ Features

- **Dual Model Prediction:** Uses Logistic Regression and Decision Tree classifiers.
- **Feature Scaling:** Applies StandardScaler for Logistic Regression preprocessing.
- **Real-time API:** Provides transaction predictions through FastAPI.
- **Interactive Dashboard:** React-based interface for submitting transactions and viewing predictions.
- **Input Validation:** Ensures transaction inputs contain exactly 30 numerical features.
- **Model Comparison:** Displays predictions from both classifiers.

## 🧠 Machine Learning Models

FraudLens currently integrates:

| Model | Purpose |
|---|---|
| Logistic Regression | Binary classification |
| Decision Tree | Rule-based classification |
| StandardScaler | Feature standardisation |

The models classify transactions into two categories:

- `0` — Legitimate transaction
- `1` — Fraudulent transaction

## 🏗️ Technology Stack

**Machine Learning**
- Python
- NumPy
- Pandas
- Scikit-learn
- Joblib

**Backend**
- FastAPI
- Pydantic
- Uvicorn

**Frontend**
- React
- Vite
- Tailwind CSS

## 📁 Project Structure

```text
Fraud_lens/
│
├── backend/
│   ├── models/
│   │   ├── logistic_regression.pkl
│   │   ├── decision_tree.pkl
│   │   └── scaler.pkl
│   ├── main.py
│   ├── predict.py
│   └── schema.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── vite.config.js
│
├── notebooks/
├── data/
├── tests/
├── README.md
└── .gitignore
```

## ⚙️ Application Architecture

1. The user submits a transaction feature vector through the frontend.
2. React sends the input to the FastAPI prediction endpoint.
3. The backend validates the input using Pydantic.
4. The Logistic Regression model receives scaled features.
5. The Decision Tree model receives features in its training representation.
6. Both models generate predictions.
7. The API returns the results to the frontend.
8. The dashboard displays the classification results.

## 🚀 Getting Started

### Prerequisites

- Python
- Node.js and npm
- Git

### Backend Setup

Create and activate a Python virtual environment, then install