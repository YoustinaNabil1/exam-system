import React from 'react';
import { ExamHeader } from '../components/ExamHeader';
import { QuestionCard } from '../components/QuestionCard';
import { QuestionNavigation } from '../components/QuestionNavigation';
import { useExam } from '../context/ExamContext';

export const ExamScreen: React.FC = () => {
    const { loading, error, initExam } = useExam();

    if (loading) {
        return (
            <div className="min-h-screen bg-[#030a1c] flex flex-col items-center justify-center text-white p-4">
                <div className="w-12 h-12 border-4 border-[#00C8FF] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-gray-300 font-medium">جاري تحميل بيانات الامتحان...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#030a1c] flex flex-col items-center justify-center text-white p-4">
                <div className="bg-[#06205B] border border-red-500/50 p-6 rounded-2xl max-w-md text-center">
                    <h2 className="text-xl font-bold text-red-400 mb-2">عذراً، حدث خطأ!</h2>
                    <p className="text-gray-300 text-sm mb-6">{error}</p>
                    <button
                        onClick={initExam}
                        className="px-6 py-2.5 bg-[#00C8FF] text-[#030a1c] font-bold rounded-xl hover:bg-[#00c8ff]/80 transition-all"
                    >
                        إعادة المحاولة
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#030a1c] flex flex-col text-white">
            <ExamHeader />

            <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                    <QuestionCard />
                </div>
                <div className="lg:col-span-1">
                    <QuestionNavigation />
                </div>
            </main>
        </div>
    );
};