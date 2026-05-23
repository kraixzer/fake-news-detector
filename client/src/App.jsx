import { useState } from "react";
import axios from "axios";

function App() {

  const [news, setNews] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeNews = async () => {

    if (!news.trim()) {
      alert("Please enter news text");
      return;
    }

    try {

      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        {
          text: news
        }
      );

      setResult(response.data);

    } catch (error) {

      console.error(error);
      alert("Error connecting to API");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-10">

      <h1 className="text-4xl font-bold mb-8 text-center">
        AI Fake News Detector
      </h1>

      <textarea
        className="w-full max-w-3xl h-64 p-4 border rounded-xl shadow-md bg-white"
        placeholder="Paste news article here..."
        value={news}
        onChange={(e) => setNews(e.target.value)}
      />

      <button
        onClick={analyzeNews}
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
      >
        {loading ? "Analyzing..." : "Analyze News"}
      </button>

      {result && (
        <div className="mt-10 bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl">

          <h2 className="text-2xl font-bold mb-4">
            Prediction Result
          </h2>

          <p className="text-xl mb-2">
            Status:
            <span
              className={`ml-2 font-bold ${
                result.prediction === "FAKE"
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {result.prediction}
            </span>
          </p>

          <p className="text-lg">
            Confidence:
            {result.suspicious_words.length > 0 && (
  <div className="mt-4">

    <h3 className="font-bold text-red-600 mb-2">
      Suspicious Words Detected:
    </h3>

    <div className="flex flex-wrap gap-2">

      {result.suspicious_words.map((word, index) => (
        <span
          key={index}
          className="bg-red-100 text-red-700 px-3 py-1 rounded-full"
        >
          {word}
        </span>
      ))}

    </div>

  </div>
)}
            <span className="font-semibold ml-2">
              {result.confidence}%
            </span>
          </p>

        </div>
      )}

    </div>
  );
}

export default App;