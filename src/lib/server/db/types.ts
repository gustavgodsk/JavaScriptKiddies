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

export type InsertQuestion = typeof questions.$inferInsert;
export type InsertChoice = typeof choices.$inferInsert;

export type ClientQuestion = NonNullable<Awaited<ReturnType<typeof getClientQuestionBySlug>>>;
export type ClientChoice = ClientQuestion['choices'][number];
export type QuizWithStats = NonNullable<Awaited<ReturnType<typeof getAllQuizzesWithStats>>>[number];
export type AdminQuestion = NonNullable<Awaited<ReturnType<typeof getAdminQuestions>>>[number];
export type AdminQuizzes = NonNullable<Awaited<ReturnType<typeof getAdminQuizzes>>>[number];
