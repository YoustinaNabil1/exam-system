import React, { useState } from 'react';
import { useExam } from '../context/ExamContext';

export const ReviewScreen: React.FC = () => {
    const { resultData, setScreen } = useExam();
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!resultData || !resultData.questions || resultData.questions.length === 0) return null;

    const totalQuestions = resultData.questions.length;
    const currentQ = resultData.questions[currentIndex];

    const hasAnswered = currentQ.yourAnswer && currentQ.yourAnswer.length > 0;

    const handleNext = () => {
        if (currentIndex < totalQuestions - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            setScreen('result');
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    return (
        <div className="h-screen bg-[#030B1E] text-white p-4 max-w-md mx-auto space-y-4 no-scrollbar" dir="rtl">
            <div className="flex items-center justify-between py-2">
                <button
                    onClick={() => setScreen('result')}
                    className="w-8 h-8 rounded-full bg-[#0A1A3A] border border-[#162B56] flex items-center justify-center text-white hover:bg-[#162B56] transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
                <h1 className="text-sm font-bold">
                    مراجعة السؤال {currentIndex + 1}/{totalQuestions}
                </h1>
                <div className="w-8"></div>
            </div>

            <div className="w-full bg-[#0A1A3A] h-1.5 rounded-full overflow-hidden">
                <div
                    className="bg-[#00C8FF] h-full transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
                ></div>
            </div>

            <div className="bg-[#0A1A3A] border border-[#162B56] rounded-2xl overflow-hidden text-right">
                {currentQ.imageUrl && (
                    <img
                        src={currentQ.imageUrl}
                        alt="Question visual"
                        className="w-full h-40 object-cover"
                    />
                )}
                <div className="p-4 space-y-1">
                    <span className="text-[10px] text-[#00C8FF] font-semibold block">
                        السؤال {currentIndex + 1}
                    </span>
                    <h3 className="text-sm font-bold text-white leading-relaxed">
                        {currentQ.title}
                    </h3>
                </div>
            </div>

            <div className="space-y-3">
                {currentQ.options.map((opt) => {
                    const isSelected = currentQ.yourAnswer?.includes(opt.index);
                    const isCorrect = opt.isCorrect;

                    let cardStyles = "bg-[#0A1A3A] border-[#162B56] text-gray-300";
                    let badge = null;

                    if (isCorrect) {
                        cardStyles = "bg-[#00E599]/10 border-[#00E599] text-[#00E599]";
                        badge = (
                            <div className="flex items-center gap-1 text-xs font-bold">
                                <span>{isSelected ? "إجابتك الصحيحة" : "الإجابة الصحيحة"}</span>
                                <div className="w-5 h-5 rounded-full bg-[#00E599] text-[#030B1E] flex items-center justify-center text-[10px]">
                                    ✓
                                </div>
                            </div>
                        );
                    } else if (isSelected && !isCorrect) {
                        cardStyles = "bg-[#FF4D6D]/10 border-[#FF4D6D] text-[#FF4D6D]";
                        badge = (
                            <div className="flex items-center gap-1 text-xs font-bold">
                                <span>إجابتك</span>
                                <div className="w-5 h-5 rounded-full bg-[#FF4D6D] text-white flex items-center justify-center text-[10px]">
                                    ✕
                                </div>
                            </div>
                        );
                    }

                    return (
                        <div
                            key={opt.index}
                            className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${cardStyles}`}
                        >
                            <span className="text-sm font-semibold">{opt.text}</span>

                            {badge ? (
                                badge
                            ) : (
                                <div className="w-6 h-6 rounded-full bg-[#162B56] flex items-center justify-center text-xs font-bold text-gray-400">
                                    {opt.index}
                                </div>
                            )}
                        </div>
                    );
                })}

                {!hasAnswered && (
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs text-center font-medium">
                        ⚠️ لم تقم بالإجابة على هذا السؤال أثناء الاختبار.
                    </div>
                )}
            </div>

            {currentQ.explanation && (
                <div className="bg-[#0A1A3A] border border-[#162B56] p-4 rounded-2xl text-right space-y-2">
                    <div className="flex items-center justify-between text-[#00C8FF]">
                        <div className="flex items-center gap-2 text-xs font-bold">
                            <span>📖 شرح السؤال</span>
                        </div>
                        <button className="w-7 h-7 rounded-full bg-[#00C8FF]/10 flex items-center justify-center text-[#00C8FF] hover:bg-[#00C8FF]/20 transition-colors">
                            ▶
                        </button>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed text-right">
                        {currentQ.explanation}
                    </p>
                </div>
            )}

            <div className="flex items-center gap-3 pt-2">
                <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className={`flex-1 py-3.5 rounded-2xl font-bold text-sm transition-all ${currentIndex === 0
                        ? 'bg-[#0A1A3A] text-gray-600 cursor-not-allowed border border-transparent'
                        : 'bg-[#0A1A3A] border border-[#162B56] text-white active:scale-95'
                        }`}
                >
                    السابق
                </button>

                <button
                    onClick={handleNext}
                    className="flex-1 py-3.5 rounded-2xl bg-linear-to-r from-[#00C8FF] to-[#0072FF] text-white font-bold text-sm shadow-lg active:scale-95 transition-all"
                >
                    {currentIndex === totalQuestions - 1 ? 'إنهاء المراجعة' : 'التالي'}
                </button>
            </div>
        </div>
    );
};