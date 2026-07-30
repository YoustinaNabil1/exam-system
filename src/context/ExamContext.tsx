import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ExamStartResponse, ExamResultResponse, Question } from '../types/exam';
import { examApi } from '../services/examApi';
import physicsImages from '../data/Images.json';

export type ScreenType = 'exam' | 'result' | 'review';

interface ExamContextType {
    screen: ScreenType;
    setScreen: (screen: ScreenType) => void;
    examData: ExamStartResponse | null;
    questions: Question[];
    currentQuestion: Question | null;
    currentIndex: number;
    setCurrentIndex: (index: number) => void;
    userAnswers: Record<number, number>;
    timeLeft: number;
    loading: boolean;
    submitting: boolean;
    savingAnswer: boolean;
    error: string | null;
    resultData: ExamResultResponse | null;
    handleSelectOption: (questionId: number, optionIndex: number) => Promise<void>;
    nextQuestion: () => void;
    prevQuestion: () => void;
    handleSubmit: () => Promise<void>;
    initExam: () => Promise<void>;
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

export const ExamProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [screen, setScreen] = useState<ScreenType>('exam');
    const [examData, setExamData] = useState<ExamStartResponse | null>(null);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
    const [timeLeft, setTimeLeft] = useState<number>(0);

    const [loading, setLoading] = useState<boolean>(true);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [savingAnswer, setSavingAnswer] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [resultData, setResultData] = useState<ExamResultResponse | null>(null);

    const initExam = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await examApi.startExam(2);

            setExamData(data);

            const rawQuestions = data.questions || [];
            const formattedQuestions = rawQuestions.map((q: Question, index: number) => ({
                ...q,
                images: (q.images && q.images.length > 0)
                    ? q.images
                    : [physicsImages[index % physicsImages.length]]
            }));

            setQuestions(formattedQuestions);
            setTimeLeft(data.timeLeft || 0);

            const initialAnswers: Record<number, number> = {};
            if (data.questions) {
                data.questions.forEach((q) => {
                    if (q.savedAnswer && q.savedAnswer.length > 0) {
                        initialAnswers[q.id] = q.savedAnswer[0];
                    }
                });
            }
            setUserAnswers(initialAnswers);
        } catch (err: any) {
            setError(err.message || 'حدث خطأ أثناء تحميل بيانات الامتحان');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        initExam();
    }, [initExam]);

    const handleSubmit = useCallback(async () => {
        if (!examData?.entryId || submitting) return;

        try {
            setSubmitting(true);
            setError(null);

            await examApi.submitExam(examData.entryId);

            const result = await examApi.getGradedResult(examData.entryId);
            setResultData(result);
            setScreen('result');
        } catch (err: any) {
            console.error('Submit Error:', err);
            setError(err.message || 'حدث خطأ أثناء تسليم وتصحيح الامتحان');
        } finally {
            setSubmitting(false);
        }
    }, [examData, submitting]);

    useEffect(() => {
        if (loading || submitting || screen !== 'exam' || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, screen, loading, submitting, handleSubmit]);

    const handleSelectOption = async (questionId: number, optionIndex: number) => {
        if (!examData?.entryId) return;

        setUserAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));

        try {
            setSavingAnswer(true);
            await examApi.autosaveAnswer(examData.entryId, questionId, optionIndex);
        } catch (err) {
            console.error('Autosave Error:', err);
        } finally {
            setSavingAnswer(false);
        }
    };

    const nextQuestion = () => {
        if (currentIndex < questions.length - 1) setCurrentIndex((prev) => prev + 1);
    };

    const prevQuestion = () => {
        if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
    };

    return (
        <ExamContext.Provider
            value={{
                screen,
                setScreen,
                examData,
                questions,
                currentQuestion: questions[currentIndex] || null,
                currentIndex,
                setCurrentIndex,
                userAnswers,
                timeLeft,
                loading,
                submitting,
                savingAnswer,
                error,
                resultData,
                handleSelectOption,
                nextQuestion,
                prevQuestion,
                handleSubmit,
                initExam,
            }}
        >
            {children}
        </ExamContext.Provider>
    );
};

export const useExam = () => {
    const context = useContext(ExamContext);
    if (!context) {
        throw new Error('useExam must be used within an ExamProvider');
    }
    return context;
};