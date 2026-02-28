import type { Difficulty } from './difficulty';
import type { Language } from './language';

export interface Quiz {
    id: number;
    title: string;
    description: string | null;
    language: Language;
    difficulty: Difficulty;
    slug: string;
    total_quiz_attempts: number;
    success_rate: number;
}
