import type { ClientChoice } from './choice';
import type { Difficulty } from './difficulty';
import type { Language } from './language';

export interface Question {
    id: number;
    title: string;
    description: string;
    code_snippet: string;
    language: Language;
    difficulty: Difficulty;
    total_attempts: number;
    correct_attempts: number;
    slug: string;
    choices?: ClientChoice[];
    explanation?: string;
}

export type ClientQuestion = Omit<Question, 'explanation'>;
