# 📰 AI Fake News Detector

<div align="center">

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**An AI-powered web application that detects fake news using Machine Learning and NLP.**  
Paste any news article → get an instant Real/Fake verdict with confidence score and suspicious keyword highlights.

[Demo](#) · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## 📸 Preview

```
Input:  "Breaking shocking conspiracy exposed by scientists"

Output:
  Prediction  →  ❌ FAKE
  Confidence  →  99.12%
  Suspicious  →  breaking, shocking, conspiracy, exposed
```

---

## ✨ Features

| Feature | Description |
|---|---|
| **Real / Fake verdict** | Classifies any pasted article instantly |
| **Confidence score** | Shows model prediction probability (e.g. 98.76%) |
| **Keyword highlights** | Flags clickbait and suspicious words found in the text |
| **REST API** | FastAPI backend with auto-generated Swagger docs |
| **TF-IDF pipeline** | Full NLP preprocessing — stopword removal + vectorization |

---

## 🧠 How It Works

```
User pastes article text
        ↓
  React frontend (Axios)
        ↓
  FastAPI backend (/predict)
        ↓
  NLP Preprocessing
  • Lowercase + clean text
  • Remove stopwords (NLTK)
  • TF-IDF vectorization
        ↓
  Logistic Regression model
        ↓
  Returns: verdict + confidence + suspicious words
```

---

## 🛠️ Tech Stack

**Frontend**
- React 18 + Vite
- Tailwind CSS
- Axios

**Backend / ML API**
- FastAPI + Uvicorn
- Scikit-learn (Logistic Regression, TF-IDF)
- Pandas, NumPy, Joblib, NLTK

**Dataset**
- [Kaggle Fake News Dataset](https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset) — `Fake.csv` + `True.csv`

---

## 📁 Project Structure

```
fake-news-detector/
├── client/                  # React frontend
│   ├── src/
│   │   ├── App.jsx
│   │   └── components/
│   ├── package.json
│   └── vite.config.js
│
├── ml-api/                  # FastAPI + ML backend
│   ├── main.py              # FastAPI app + /predict endpoint
│   ├── train_model.py       # Model training script
│   ├── fake_news_model.pkl  # Trained model (generated)
│   └── requirements.txt
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js 18+
- Python 3.10+
- Git

---

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/fake-news-detector.git
cd fake-news-detector
```

---

### 2️⃣ Frontend setup

```bash
cd client
npm install
npm run dev
```

Frontend runs at → `http://localhost:5173`

---

### 3️⃣ ML API setup

Open a **new terminal** window:

```bash
cd ml-api
```

Create and activate a virtual environment:

```bash
# Windows (Git Bash)
python -m venv venv
source venv/Scripts/activate

# macOS / Linux
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install fastapi uvicorn scikit-learn pandas numpy joblib nltk
```

---

### 4️⃣ Download the dataset

1. Download from [Kaggle Fake News Dataset](https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset)
2. Place `Fake.csv` and `True.csv` inside the `ml-api/` folder

---

### 5️⃣ Train the model

```bash
python train_model.py
```

This generates `fake_news_model.pkl` in the same folder.

---

### 6️⃣ Start the API server

```bash
uvicorn main:app --reload
```

API runs at → `http://127.0.0.1:8000`  
Swagger docs → `http://127.0.0.1:8000/docs`

---

## 🧪 API Usage

### `POST /predict`

**Request body:**
```json
{
  "text": "Breaking shocking conspiracy exposed by scientists"
}
```

**Response:**
```json
{
  "prediction": "FAKE",
  "confidence": 99.12,
  "suspicious_words": ["breaking", "shocking", "conspiracy", "exposed"]
}
```

---

## 📊 Model Performance

| Metric | Score |
|---|---|
| Algorithm | Logistic Regression |
| Vectorizer | TF-IDF |
| Dataset size | ~44,000 articles |
| Accuracy | ~98% |

---

## 🗺️ Roadmap

- [ ] BERT / transformer model upgrade
- [ ] URL input support (scrape & analyze)
- [ ] Chrome extension for real-time detection
- [ ] User history dashboard
- [ ] Source credibility checker

<div align="center">
Built with Python, React, and a healthy distrust of clickbait.
</div>