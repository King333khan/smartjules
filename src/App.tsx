import { useState } from 'react';
import { StartScreen } from './StartScreen';
import { QuestionScreen } from './QuestionScreen';
import { ResultScreen } from './ResultScreen';
import { quizData } from './data';
import { GraduationCap } from 'lucide-react';

type QuizState = 'start' | 'quiz' | 'result';

function App() {
  const [quizState, setQuizState] = useState<QuizState>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleStart = () => {
    setQuizState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizState('result');
    }
  };

  const handleRestart = () => {
    setQuizState('start');
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] font-sans text-slate-800 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="bg-blue-700 p-2 rounded-xl text-white">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-blue-900 leading-tight">Quiz<br/>Master</h1>
            <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase mt-1">Assessment Portal</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {quizState === 'start' && (
            <StartScreen
              onStart={handleStart}
              totalQuestions={quizData.length}
            />
          )}

          {quizState === 'quiz' && (
            <QuestionScreen
              question={quizData[currentQuestionIndex]}
              currentIndex={currentQuestionIndex}
              totalQuestions={quizData.length}
              onAnswer={handleAnswer}
            />
          )}

          {quizState === 'result' && (
            <ResultScreen
              score={score}
              totalQuestions={quizData.length}
              onRestart={handleRestart}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
