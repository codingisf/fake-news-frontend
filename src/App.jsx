import { useState } from "react";
import Header from "./components/Header";
import InputSection from "./components/InputSection";
import Controls from "./components/Controls";
import ResultSection from "./components/ResultSection";
import Footer from "./components/Footer";
import { predictNews, trainModel } from "./services/api";

function App() {
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTraining, setIsTraining] = useState(false);
  const [error, setError] = useState(null);

  const handleCheckNews = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const data = await predictNews(inputText);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to analyze news");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTrainModel = async () => {
    setIsTraining(true);
    setError(null);
    try {
      const data = await trainModel();
      alert(
        `Training Complete!\nAccuracy: ${(data.metrics.lr.accuracy * 100).toFixed(2)}%\nPrecision: ${(data.metrics.lr.precision * 100).toFixed(2)}%`,
      );
    } catch (err) {
      console.error(err);
      alert("Training failed: " + (err.detail || err.message));
    } finally {
      setIsTraining(false);
    }
  };

  const handleClear = () => {
    setInputText("");
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <div className="container mx-auto px-4 max-w-4xl flex-grow flex flex-col justify-center py-8">
        <Header onTrain={handleTrainModel} isTraining={isTraining} />

        <main className="flex flex-col items-center w-full">
          <InputSection text={inputText} setText={setInputText} />

          <Controls
            onCheck={handleCheckNews}
            onClear={handleClear}
            isLoading={isLoading}
            isDisabled={!inputText.trim()}
          />

          {error && (
            <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {isLoading && (
            <div className="my-8 text-blue-600 animate-pulse font-medium flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              Processing text content...
            </div>
          )}

          <ResultSection result={result} />
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
