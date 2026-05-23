from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel
import joblib

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Load trained model
model = joblib.load("fake_news_model.pkl")

class NewsInput(BaseModel):
    text: str

@app.get("/")
def home():
    return {
        "message": "Fake News ML API Running"
    }

fake_keywords = [
    "shocking",
    "secret",
    "breaking",
    "miracle",
    "exposed",
    "unbelievable",
    "click here",
    "conspiracy"
]

@app.post("/predict")
def predict(news: NewsInput):

    prediction = model.predict([news.text])[0]

    probabilities = model.predict_proba([news.text])[0]

    confidence = max(probabilities)

    # Find suspicious keywords
    detected_keywords = []

    text_lower = news.text.lower()

    for word in fake_keywords:
        if word in text_lower:
            detected_keywords.append(word)

    return {
        "prediction": prediction,
        "confidence": round(float(confidence) * 100, 2),
        "suspicious_words": detected_keywords
    }