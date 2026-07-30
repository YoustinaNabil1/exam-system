import React from 'react';
import { useExam } from '../context/ExamContext';

export const ResultScreen: React.FC = () => {
    const { resultData, setScreen } = useExam();

    if (!resultData) return null;

    const totalQuestions = resultData.questions.length;
    const scorePercentage = Math.round((resultData.examMark / resultData.totalMark) * 100);

    const correctCount = resultData.questions.filter((q) => q.solutionStatus === 'correct').length;
    const wrongCount = resultData.questions.filter((q) => q.solutionStatus === 'incorrect').length;
    const skippedCount = totalQuestions - (correctCount + wrongCount);

    const isPassed = scorePercentage >= 50;

    return (
        <div className="min-h-screen bg-[#030B1E] flex flex-col items-center justify-between p-6 text-white text-center" dir="rtl">
            <div className="w-full max-w-sm flex-1 flex flex-col items-center justify-center space-y-6">

                <div className="relative">
                    <div
                        className={`w-28 h-28 rounded-3xl flex items-center justify-center transition-all ${isPassed
                            ? 'bg-[#00E599] text-[#030B1E] shadow-[0_0_50px_rgba(0,229,153,0.4)]'
                            : 'bg-[#FF4D6D] text-white shadow-[0_0_50px_rgba(255,77,109,0.4)]'
                            }`}
                    >
                        {isPassed ? (
                            <svg className="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                        ) : (
                            <svg className="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        )}
                    </div>
                </div>

                <div>
                    <span className={`text-xs font-bold block mb-1 ${isPassed ? 'text-[#00E599]' : 'text-[#FF4D6D]'}`}>
                        {isPassed ? 'تهانينا! 🎉' : 'حاول مرة أخرى! 💪'}
                    </span>
                    <h1 className="text-2xl font-black text-white mb-1">
                        {isPassed ? 'لقد اجتزت الامتحان بنجاح' : 'لم تتجاوز الاختبار هذه المرة'}
                    </h1>
                    <p className="text-xs text-gray-400">
                        {isPassed ? 'تم فتح الدرس التالي في الدورة' : 'يمكنك مراجعة الأخطاء وإعادة المحاولة'}
                    </p>
                </div>

                <div className="w-full bg-[#0A1A3A] border border-[#162B56] rounded-3xl p-6 space-y-5">
                    <div>
                        <span className="text-xs text-gray-400 font-medium">النتيجة النهائية</span>
                        <div className={`text-5xl font-black flex items-center justify-center gap-1 dir-ltr mt-1 ${isPassed ? 'text-[#00E599]' : 'text-[#FF4D6D]'}`}>
                            <span>{scorePercentage}</span>
                            <span className="text-2xl">%</span>
                        </div>
                    </div>

                    <div className={`grid gap-2 ${skippedCount > 0 ? 'grid-cols-3' : 'grid-cols-2'}`}>

                        <div className="bg-[#050F2C] border border-[#162B56] p-3 rounded-2xl flex flex-col items-center">
                            <div className="w-5 h-5 rounded-full bg-[#00E599]/20 text-[#00E599] flex items-center justify-center text-[10px] font-bold mb-1">✓</div>
                            <span className="text-lg font-bold text-[#00E599]">{correctCount}</span>
                            <span className="text-[10px] text-gray-400">صحيحة</span>
                        </div>


                        <div className="bg-[#050F2C] border border-[#162B56] p-3 rounded-2xl flex flex-col items-center">
                            <div className="w-5 h-5 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-[10px] font-bold mb-1">✕</div>
                            <span className="text-lg font-bold text-red-400">{wrongCount}</span>
                            <span className="text-[10px] text-gray-400">خاطئة</span>
                        </div>


                        {skippedCount > 0 && (
                            <div className="bg-[#050F2C] border border-[#162B56] p-3 rounded-2xl flex flex-col items-center">
                                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px] font-bold mb-1">-</div>
                                <span className="text-lg font-bold text-amber-400">{skippedCount}</span>
                                <span className="text-[10px] text-gray-400">متروكة</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="w-full max-w-sm space-y-3 pt-6">
                <button
                    onClick={() => setScreen('review')}
                    className="w-full py-3.5 bg-[#0A1A3A] border border-[#162B56] text-white font-bold text-sm rounded-2xl hover:bg-[#162B56] active:scale-95 transition-all"
                >
                    مراجعة الأسئلة والإجابات
                </button>

                <button
                    onClick={() => alert(isPassed ? 'الانتقال للدرس التالي...' : 'إعادة الامتحان...')}
                    className="w-full py-3.5 bg-linear-to-r from-[#00C8FF] to-[#0072FF] text-white font-bold text-sm rounded-2xl shadow-lg shadow-[#00C8FF]/20 active:scale-95 transition-all"
                >
                    {isPassed ? 'ابدأ الدرس التالي' : 'إعادة الاختبار'}
                </button>
            </div>
        </div>
    );
};