import { useState } from 'react';
import type { Question } from './data';

interface QuestionScreenProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
}

export function QuestionScreen({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
}: QuestionScreenProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedOption !== null) {
      setIsSubmitted(true);
      setTimeout(() => {
        onAnswer(selectedOption === question.correctAnswer);
        if (currentIndex < totalQuestions - 1) {
          setSelectedOption(null);
          setIsSubmitted(false);
        }
      }, 1000); // 1 second delay to show the correct answer
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span className="text-sm font-semibold text-blue-700">
            {Math.round(((currentIndex + 1) / totalQuestions) * 100)}%
          </span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2">
          <div
            className="bg-blue-700 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-tight">
        {question.text}
      </h3>

      {/* Options */}
      <div className="space-y-4 mb-8">
        {question.options.map((option, index) => {
          let buttonClass =
            "w-full text-left p-4 rounded-xl border-2 transition-all font-medium ";

          if (!isSubmitted) {
            buttonClass +=
              selectedOption === index
                ? "border-blue-700 bg-blue-50 text-blue-900"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50";
          } else {
            // It is submitted
            if (index === question.correctAnswer) {
              buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-900";
            } else if (index === selectedOption) {
              buttonClass += "border-red-500 bg-red-50 text-red-900";
            } else {
              buttonClass += "border-slate-200 bg-white text-slate-400 opacity-50";
            }
          }

          return (
            <button
              key={index}
              disabled={isSubmitted}
              onClick={() => setSelectedOption(index)}
              className={buttonClass}
            >
              <span className="inline-block w-6 h-6 rounded-full border border-current text-center text-sm leading-snug mr-3 opacity-70">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {/* Footer / Submit */}
      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={selectedOption === null || isSubmitted}
          className="px-8 py-3 bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-sm transition-colors"
        >
          {currentIndex === totalQuestions - 1 ? "Finish" : "Next Question"}
        </button>
      </div>
    </div>
  );
}
