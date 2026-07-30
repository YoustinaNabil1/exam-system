import React from 'react';
import { useExam } from './context/ExamContext';
import { ExamHeader } from './components/ExamHeader';
import { QuestionCard } from './components/QuestionCard';
import { ResultScreen } from './screens/ResultScreen';
import { ReviewScreen } from './screens/ReviewScreen';

export const App: React.FC = () => {
  const { screen, loading, submitting, error } = useExam();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020612] flex items-center justify-center text-white text-sm">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-[#00C8FF] border-t-transparent rounded-full animate-spin"></div>
          <span>جاري تحميل الامتحان...</span>
        </div>
      </div>
    );
  }

  if (submitting) {
    return (
      <div className="min-h-screen bg-[#020612] flex items-center justify-center text-white text-sm">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-[#00E599] border-t-transparent rounded-full animate-spin"></div>
          <span>جاري تصحيح الاختبار وإنشاء النتيجة...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#020612] flex items-center justify-center text-white text-sm p-4 text-center">
        <div className="bg-[#0A1A3A] border border-[#FF4D6D] p-6 rounded-2xl max-w-xs space-y-3">
          <p className="text-[#FF4D6D] font-bold">⚠️ حدث خطأ</p>
          <p className="text-xs text-gray-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020612] flex justify-center items-center p-0 sm:p-4 dir-rtl font-sans">
      <div className="w-full max-w-105 bg-[#030B1E] min-h-screen sm:min-h-210 sm:h-[90vh] sm:rounded-3xl border-0 sm:border border-[#162B56] shadow-2xl overflow-y-auto [scrollbar-none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex flex-col relative">

        {screen === 'exam' && (
          <div className="flex flex-col h-full p-4 space-y-4">
            <ExamHeader />
            <QuestionCard />
          </div>
        )}

        {screen === 'result' && <ResultScreen />}

        {screen === 'review' && <ReviewScreen />}

      </div>
    </div>
  );
};

export default App;