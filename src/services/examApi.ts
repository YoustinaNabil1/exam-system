import type { ExamStartResponse, ExamResultResponse } from '../types/exam';

const BASE_URL = import.meta.env.VITE_API_URL;

export const examApi = {
    startExam: async (examId: number = 2): Promise<ExamStartResponse> => {
        const res = await fetch(`${BASE_URL}/exams/${examId}/start`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
        });
        if (!res.ok) throw new Error('فشل في تحميل بيانات الامتحان');
        return res.json();
    },

    autosaveAnswer: async (
        entryId: number,
        questionId: number,
        answerIndex: number
    ): Promise<{ saved: boolean; answer: number[] }> => {
        const res = await fetch(`${BASE_URL}/exam-entries/${entryId}/answers/${questionId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ answer: String(answerIndex) }),
        });
        if (!res.ok) throw new Error('فشل حفظ الإجابة تلقائياً');
        return res.json();
    },

    submitExam: async (entryId: number): Promise<{ status: string; entryId: number }> => {
        const res = await fetch(`${BASE_URL}/exam-entries/${entryId}/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
        });
        if (!res.ok) throw new Error('فشل في تسليم الامتحان');
        return res.json();
    },

    getGradedResult: async (entryId: number): Promise<ExamResultResponse> => {
        const res = await fetch(`${BASE_URL}/exam-entries/${entryId}`);
        if (!res.ok) throw new Error('فشل في جلب نتيجة الامتحان');
        return res.json();
    },
};