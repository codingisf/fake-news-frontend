import React from "react";
import { RefreshCw } from "lucide-react";

const Header = ({ onTrain, isTraining }) => {
  return (
    <header className="relative text-center py-8">
      <div className="absolute top-4 right-4">
        <button
          onClick={onTrain}
          disabled={isTraining}
          className={`flex items-center gap-2 px-4 py-2 text-sm -mt-5 font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors ${
            isTraining ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <RefreshCw size={16} className={isTraining ? "animate-spin" : ""} />
          {isTraining ? "Training..." : "Retrain Model"}
        </button>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
        AI-Based Tamil Fake News Detection System for Language Using Natural
        Language Processing
      </h1>
      <h2 className="text-xl text-blue-600 font-medium">
        Fake News Detection Using AI & NLP
      </h2>
    </header>
  );
};

export default Header;
