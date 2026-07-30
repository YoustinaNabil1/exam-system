export interface Option {
    index: number;
    text: string;
}

export interface Question {
    id: number;
    order: number;
    type?: string;
    title: string;
    body?: string;
    equation?: string | null;
    isLatin?: boolean;
    mark: number;
    maxSelections?: number;
    images?: string[];
    options: Option[];
    savedAnswer?: number[];
}

export interface ExamStartResponse {
    entryId: number;
    examId: number;
    name: string;
    timeLeft: number;
    endsAt: string;
    questions: Question[];
}

export interface GradedOption extends Option {
    isCorrect: boolean;
}

export interface GradedQuestion {
    id: number;
    order: number;
    title: string;
    mark: number;
    options: GradedOption[];
    yourAnswer: number[];
    questionMark: number;
    solutionStatus: 'correct' | 'incorrect' | 'pending';
    explanation?: string;
    imageUrl?: string;
}

export interface ExamResultResponse {
    entryId: number;
    examId: number;
    status: 'running' | 'marked';
    released: boolean;
    examMark: number;
    totalMark: number;
    passMark: number;
    passed: boolean;
    submittedAt: string;
    questions: GradedQuestion[];
}