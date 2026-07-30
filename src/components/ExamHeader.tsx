import React from 'react';
import { useExam } from '../context/ExamContext';

export const ExamHeader: React.FC = () => {
    const { currentIndex, questions, timeLeft } = useExam();

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progressPercentage = questions.length > 0
        ? ((currentIndex + 1) / questions.length) * 100
        : 0;

    return (
        <div className="w-full bg-[#030B1E] pt-4 px-4 pb-2">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5 bg-[#0A1A3A] border border-[#162B56] px-3 py-1.5 rounded-full text-xs font-semibold text-white">
                    <span className="font-mono dir-ltr">{formatTime(timeLeft)}</span>
                    <svg className="w-4 h-4 text-[#00C8FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <div className="text-center">
                    <span className="text-[10px] text-gray-400 block font-medium">امتحان الشهر</span>
                    <span className="text-sm font-bold text-white">
                        السؤال {currentIndex + 1} من {questions.length}
                    </span>
                </div>

                <button className="w-8 h-8 rounded-full bg-[#0A1A3A] border border-[#162B56] flex items-center justify-center text-white hover:bg-[#162B56]">
                    <svg className="w-4 h-4 dir-rtl transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>

            <div className="w-full bg-[#0A1A3A] h-1.5 rounded-full overflow-hidden">
                <div
                    className="bg-[#00C8FF] h-full transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>
        </div>
    );
};