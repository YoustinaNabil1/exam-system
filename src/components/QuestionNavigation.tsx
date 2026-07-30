import React from 'react';
import { useExam } from '../context/ExamContext';

export const QuestionNavigation: React.FC = () => {
    const {
        questions,
        currentIndex,
        setCurrentIndex,
        userAnswers,
        nextQuestion,
        prevQuestion,
        handleSubmit,
        loading,
    } = useExam();

    return (
        <div className="bg-[#06205B] border border-[#123780] rounded-2xl p-6 shadow-xl space-y-6">
            <div>
                <h3 className="text-sm font-semibold text-gray-300 mb-3">قائمة الأسئلة</h3>
                <div className="grid grid-cols-4 gap-2">
                    {questions.map((q, idx) => {
                        const isAnswered = userAnswers[q.id] !== undefined;
                        const isCurrent = idx === currentIndex;

                        return (
                            <button
                                key={q.id}
                                onClick={() => setCurrentIndex(idx)}
                                className={`h-10 rounded-lg text-sm font-bold border transition-all ${isCurrent
                                    ? 'border-[#00C8FF] bg-[#00C8FF] text-[#030a1c]'
                                    : isAnswered
                                        ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                                        : 'border-[#123780] bg-[#050F2C] text-gray-400 hover:border-gray-500'
                                    }`}
                            >
                                {idx + 1}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#123780]">
                <div className="flex gap-2">
                    <button
                        onClick={prevQuestion}
                        disabled={currentIndex === 0}
                        className="flex-1 py-2.5 rounded-xl border border-[#123780] bg-[#050F2C] text-gray-300 font-semibold text-sm disabled:opacity-40 hover:bg-[#123780]"
                    >
                        السابق
                    </button>
                    <button
                        onClick={nextQuestion}
                        disabled={currentIndex === questions.length - 1}
                        className="flex-1 py-2.5 rounded-xl bg-[#00C8FF] text-[#030a1c] font-bold text-sm disabled:opacity-40 hover:bg-[#00c8ff]/80"
                    >
                        التالي
                    </button>
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-emerald-500 text-white font-bold text-sm hover:bg-emerald-600 transition-all disabled:opacity-50"
                >
                    {loading ? 'جاري التسليم...' : 'إنهاء وتسليم الامتحان'}
                </button>
            </div>
        </div>
    );
};