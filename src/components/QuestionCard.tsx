import React from 'react';
import { useExam } from '../context/ExamContext';

const optionLabels = ['أ', 'ب', 'ج', 'د'];

export const QuestionCard: React.FC = () => {
    const {
        currentQuestion,
        userAnswers,
        handleSelectOption,
        nextQuestion,
        prevQuestion,
        handleSubmit,
        questions,
        currentIndex
    } = useExam();

    if (!currentQuestion) return null;

    const selectedAnswer = userAnswers[currentQuestion.id];
    const isFirstQuestion = currentIndex === 0;
    const isLastQuestion = questions && currentIndex === questions.length - 1;

    return (
        <div className="w-full space-y-4">
            <div className="bg-[#0A1A3A] border border-[#162B56] rounded-3xl overflow-hidden shadow-2xl">
                {currentQuestion.images && currentQuestion.images.length > 0 && (
                    <div className="w-full h-44 bg-[#050F2C] overflow-hidden">
                        <img
                            src={currentQuestion.images[0]}
                            alt="Question illustration"
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                <div className="p-5 text-right">
                    <span className="text-[11px] text-[#00C8FF] font-semibold block mb-1">
                        السؤال {currentQuestion.order}
                    </span>
                    <h2 className="text-base font-bold text-white leading-relaxed">
                        {currentQuestion.title}
                    </h2>
                    {currentQuestion.body && (
                        <p className="text-xs text-gray-300 mt-2">{currentQuestion.body}</p>
                    )}
                </div>
            </div>

            <div className="space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedAnswer === opt.index;

                    return (
                        <button
                            key={opt.index}
                            onClick={() => handleSelectOption(currentQuestion.id, opt.index)}
                            className={`w-full p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between text-right ${isSelected
                                ? 'border-[#00C8FF] bg-[#00C8FF]/10 text-white shadow-lg shadow-[#00C8FF]/10'
                                : 'border-[#162B56] bg-[#0A1A3A] text-gray-200 hover:border-[#00C8FF]/40'
                                }`}
                        >
                            <span className="text-sm font-semibold">{opt.text}</span>

                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isSelected
                                    ? 'bg-[#00C8FF] text-[#030B1E]'
                                    : 'bg-[#050F2C] text-gray-300 border border-[#162B56]'
                                    }`}
                            >
                                {optionLabels[idx] || opt.index}
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="flex items-center gap-3 pt-2">
                <button
                    onClick={prevQuestion}
                    disabled={isFirstQuestion}
                    className={`flex-1 py-3.5 px-4 rounded-2xl text-sm font-bold border transition-all ${isFirstQuestion
                        ? 'bg-[#0A1A3A]/50 text-gray-600 border-[#162B56]/50 cursor-not-allowed'
                        : 'bg-[#0A1A3A] text-white border-[#162B56] hover:bg-[#10244B]'
                        }`}
                >
                    السابق
                </button>

                {isLastQuestion ? (
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-3.5 px-4 rounded-2xl text-sm font-bold bg-linear-to-r from-[#00C8FF] to-[#0072FF] text-white shadow-lg shadow-[#00C8FF]/20 hover:opacity-95 transition-all"
                    >
                        إنهاء وتسليم
                    </button>
                ) : (
                    <button
                        onClick={nextQuestion}
                        className="flex-1 py-3.5 px-4 rounded-2xl text-sm font-bold bg-linear-to-r from-[#00C8FF] to-[#0072FF] text-white shadow-lg shadow-[#00C8FF]/20 hover:opacity-95 transition-all"
                    >
                        التالي
                    </button>
                )}
            </div>
        </div>
    );
};