import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, XCircle, Trophy, ArrowRight, RotateCcw } from 'lucide-react';
import Button from '../components/ui/Button';
import { cn } from '../utils/cn';
import { useQuiz } from '../hooks/useQuiz';
import { quizService } from '../services/quizService';
import Loading from '../components/ui/Loading';
import ErrorComponent from '../components/ui/ErrorComponent';

export default function Quiz() {
  const { id } = useParams();
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();
  
  const { quiz: quizzes, loading, error } = useQuiz(id);

  if (loading) return <div className="min-h-screen pt-20"><Loading /></div>;
  if (error || !quizzes || quizzes.length === 0) return <ErrorComponent message={error || "No quiz available for this lesson"} />;

  const currentQuiz = quizzes[currentQuestionIdx];
  const options = [currentQuiz.option_a, currentQuiz.option_b, currentQuiz.option_c, currentQuiz.option_d];
  const isCorrect = selectedOption === currentQuiz.correct_answer;

  const handleSubmit = () => {
    if (selectedOption !== null) {
      setIsSubmitted(true);
      if (isCorrect) {
          setScore(score + 10);
      }
    }
  };

  const handleNext = async () => {
    if (currentQuestionIdx < quizzes.length - 1) {
        setCurrentQuestionIdx(currentQuestionIdx + 1);
        setSelectedOption(null);
        setIsSubmitted(false);
    } else {
        // Submit quiz results
        try {
            // Course ID is needed, mock it as 1 for now if we don't have it, or get it from context/state
            await quizService.submitQuiz(1, id, score, 100);
            navigate(`/lesson/${id}`); // Or dashboard
        } catch (err) {
            console.error(err);
            navigate(`/lesson/${id}`);
        }
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2 font-medium">
            <span>Question {currentQuestionIdx + 1} of {quizzes.length}</span>
            <span>{Math.round(((currentQuestionIdx) / quizzes.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${((currentQuestionIdx) / quizzes.length) * 100}%` }}></div>
          </div>
        </div>

        {/* Quiz Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 md:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 leading-snug">
              {currentQuiz.question}
            </h2>

            <div className="space-y-4">
              {options.map((option, index) => {
                const isSelected = selectedOption === index;
                const showCorrect = isSubmitted && index === currentQuiz.correct_answer;
                const showWrong = isSubmitted && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    disabled={isSubmitted}
                    onClick={() => setSelectedOption(index)}
                    className={cn(
                      "w-full text-left px-6 py-4 rounded-xl border-2 transition-all flex items-center justify-between group",
                      !isSubmitted && !isSelected && "border-gray-100 hover:border-blue-200 hover:bg-blue-50",
                      !isSubmitted && isSelected && "border-blue-600 bg-blue-50",
                      showCorrect && "border-green-500 bg-green-50",
                      showWrong && "border-red-500 bg-red-50",
                      isSubmitted && !showCorrect && !showWrong && "border-gray-100 opacity-50 cursor-not-allowed"
                    )}
                  >
                    <span className={cn(
                      "font-medium text-lg",
                      !isSubmitted && isSelected ? "text-blue-900" : "text-gray-700",
                      showCorrect && "text-green-900",
                      showWrong && "text-red-900"
                    )}>
                      {option}
                    </span>
                    
                    {/* Status Icons */}
                    {showCorrect && <CheckCircle2 className="h-6 w-6 text-green-500" />}
                    {showWrong && <XCircle className="h-6 w-6 text-red-500" />}
                    {!isSubmitted && isSelected && (
                      <div className="w-6 h-6 rounded-full border-4 border-blue-600"></div>
                    )}
                    {!isSubmitted && !isSelected && (
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-blue-300 transition-colors"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          
          <div className="bg-gray-50 px-8 py-6 border-t border-gray-100 flex justify-between items-center">
            {isSubmitted ? (
              <>
                <div className="flex items-center gap-3">
                  {isCorrect ? (
                    <>
                      <div className="bg-green-100 p-2 rounded-full">
                        <Trophy className="h-5 w-5 text-green-600" />
                      </div>
                      <span className="font-bold text-green-700">Excellent! +10 Points</span>
                    </>
                  ) : (
                    <>
                      <div className="bg-orange-100 p-2 rounded-full">
                        <RotateCcw className="h-5 w-5 text-orange-600" />
                      </div>
                      <span className="font-bold text-orange-700">Not quite. Review the explanation.</span>
                    </>
                  )}
                </div>
                <Button onClick={handleNext} className="gap-2">
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate(`/lesson/${id}`)}>Cancel</Button>
                <Button 
                  onClick={handleSubmit} 
                  disabled={selectedOption === null}
                >
                  Submit Answer
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
