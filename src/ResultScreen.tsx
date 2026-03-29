interface ResultScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export function ResultScreen({ score, totalQuestions, onRestart }: ResultScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  let resultMessage = "Good Job!";
  if (percentage === 100) {
    resultMessage = "Perfect Score!";
  } else if (percentage < 50) {
    resultMessage = "Keep Trying!";
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 bg-white rounded-2xl shadow-sm border border-slate-100 text-center">
      <div className="relative mb-8">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="60"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-slate-100"
          />
          <circle
            cx="64"
            cy="64"
            r="60"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={376.99} // 2 * PI * R
            strokeDashoffset={376.99 - (376.99 * percentage) / 100}
            className={`transition-all duration-1000 ease-out ${
              percentage >= 50 ? 'text-emerald-500' : 'text-red-500'
            }`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-slate-800">{percentage}%</span>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-slate-900 mb-2">{resultMessage}</h2>
      <p className="text-slate-500 mb-8 max-w-md">
        You correctly answered {score} out of {totalQuestions} questions.
      </p>

      <button
        onClick={onRestart}
        className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Try Again
      </button>
    </div>
  );
}
