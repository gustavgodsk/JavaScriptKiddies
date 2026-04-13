import { questions, choices, quizzes, languages, difficulties } from './schema';
import type {
    getAdminQuestions,
    getAdminQuizzes,
    getAllQuizzesWithStats,
    getClientQuestionBySlug
} from '../get-queries';

export type Question = typeof questions.$inferSelect;
export type Choice = typeof choices.$inferSelect;
export type Quiz = typeof quizzes.$inferSelect;
export type Language = typeof languages.$inferSelect;
export type Difficulty = typeof difficulties.$inferSelect;

export type InsertLanguage = typeof languages.$inferInsert;
export type InsertDifficulty = typeof difficulties.$inferInsert;
export type InsertQuiz = typeof quizzes.$inferInsert;
export type InsertQuestion = typeof questions.$inferInsert;
export type InsertChoice = typeof choices.$inferInsert;

export type ClientQuestion = NonNullable<Awaited<ReturnType<typeof getClientQuestionBySlug>>>;
export type ClientChoice = ClientQuestion['choices'][number];
export type QuizWithStats = NonNullable<Awaited<ReturnType<typeof getAllQuizzesWithStats>>>[number];
export type AdminQuestion = NonNullable<Awaited<ReturnType<typeof getAdminQuestions>>>[number];
export type AdminQuizzes = NonNullable<Awaited<ReturnType<typeof getAdminQuizzes>>>[number];

export type AdminLanguageInput = Pick<InsertLanguage, 'id' | 'title' | 'code'> & {
    iconCode?: string;
};

export type AdminDifficultyInput = Pick<InsertDifficulty, 'id' | 'title' | 'level'> & {
    color?: string;
};

export type AdminChoiceInput = Pick<InsertChoice, 'choiceText' | 'isCorrect'> & {
    id?: number;
};

export type AdminQuestionInput = Pick<
    InsertQuestion,
    'title' | 'description' | 'languageId' | 'difficultyId' | 'slug'
> & {
    id?: number;
    codeSnippet?: string | null;
    explanation?: string | null;
    choices: AdminChoiceInput[];
};

export type AdminQuizInput = Pick<InsertQuiz, 'title' | 'slug'> & {
    id?: number;
    description?: string | null;
    languageId?: string | null;
    difficultyId?: string | null;
    questionIds: number[];
};
