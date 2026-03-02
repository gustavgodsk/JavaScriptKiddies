import { db } from './db';
import { questions, quizzes, difficulties, languages, quizQuestionConnections } from './db/schema';
import { eq, sql } from 'drizzle-orm';

export async function getAllLanguages() {
    return await db.query.languages.findMany();
}

export async function getAllDifficulties() {
    return await db.query.difficulties.findMany();
}

export async function getAllClientQuestions() {
    return await db.query.questions.findMany({
        with: {
            language: true,
            difficulty: true,
            choices: { columns: { isCorrect: false } }
        }
    });
}

export async function getClientQuestionBySlug(slug: string) {
    return await db.query.questions.findFirst({
        where: eq(questions.slug, slug),
        columns: {
            explanation: false
        },
        with: {
            language: true,
            difficulty: true,
            choices: { columns: { isCorrect: false } }
        }
    });
}

export async function getClientQuestionsByQuizSlug(slug: string) {
    const quiz = await db.query.quizzes.findFirst({
        where: eq(quizzes.slug, slug),
        with: {
            quizQuestionConnections: {
                with: {
                    question: {
                        columns: {
                            explanation: false
                        },
                        with: {
                            language: true,
                            difficulty: true,
                            choices: { columns: { isCorrect: false } }
                        }
                    }
                }
            }
        }
    });

    return quiz?.quizQuestionConnections.map((qq) => qq.question) ?? [];
}

export async function getQuizBySlugWithStats(slug: string) {
    const result = await db
        .select({
            id: quizzes.id,
            title: quizzes.title,
            description: quizzes.description,
            slug: quizzes.slug,
            language: {
                id: languages.id,
                title: languages.title,
                code: languages.code
            },
            totalQuizAttempts: sql<number>`COALESCE(SUM(${questions.totalAttempts}), 0)::int`,
            successRate: sql<number>`
      CASE 
        WHEN SUM(${questions.totalAttempts}) > 0 
        THEN ROUND((SUM(${questions.correctAttempts})::numeric / SUM(${questions.totalAttempts})) * 100, 1)::float
        ELSE 0 
      END
    `
        })
        .from(quizzes)
        .innerJoin(languages, eq(quizzes.languageId, languages.id))
        .leftJoin(quizQuestionConnections, eq(quizQuestionConnections.quizId, quizzes.id))
        .leftJoin(questions, eq(questions.id, quizQuestionConnections.questionId))
        .where(eq(quizzes.slug, slug))
        .groupBy(quizzes.id, languages.id)
        .limit(1);

    return result[0];
}
export async function getAllQuizzesWithStats() {
    return await db
        .select({
            id: quizzes.id,
            title: quizzes.title,
            description: quizzes.description,
            slug: quizzes.slug,
            language: {
                id: languages.id,
                title: languages.title,
                code: languages.code
            },
            totalQuizAttempts: sql<number>`COALESCE(SUM(${questions.totalAttempts}), 0)::int`,
            successRate: sql<number>`
      CASE 
        WHEN SUM(${questions.totalAttempts}) > 0 
        THEN ROUND((SUM(${questions.correctAttempts})::numeric / SUM(${questions.totalAttempts})) * 100, 1)::float
        ELSE 0 
      END
    `
        })
        .from(quizzes)
        .innerJoin(languages, eq(quizzes.languageId, languages.id))
        .leftJoin(quizQuestionConnections, eq(quizQuestionConnections.quizId, quizzes.id))
        .leftJoin(questions, eq(questions.id, quizQuestionConnections.questionId))
        .groupBy(quizzes.id, languages.id);
}

export async function getAdminQuestions() {
    return await db.query.questions.findMany({
        with: {
            language: true,
            difficulty: true,
            choices: true
        },
        orderBy: (questions, { desc }) => [desc(questions.id)]
    });
}

export async function getAdminQuizzes() {
    return await db
        .select({
            id: quizzes.id,
            title: quizzes.title,
            description: quizzes.description,
            slug: quizzes.slug,
            language: {
                id: languages.id,
                title: languages.title,
                code: languages.code
            },
            difficulty: {
                id: difficulties.id,
                title: difficulties.title,
                level: difficulties.level
            },
            totalQuizAttempts: sql<number>`COALESCE(SUM(${questions.totalAttempts}), 0)::int`,
            successRate: sql<number>`
      CASE 
        WHEN SUM(${questions.totalAttempts}) > 0 
        THEN ROUND((SUM(${questions.correctAttempts})::numeric / SUM(${questions.totalAttempts})) * 100, 1)::float
        ELSE 0 
      END
    `
        })
        .from(quizzes)
        .leftJoin(languages, eq(quizzes.languageId, languages.id))
        .leftJoin(difficulties, eq(quizzes.difficultyId, difficulties.id))
        .leftJoin(quizQuestionConnections, eq(quizQuestionConnections.quizId, quizzes.id))
        .leftJoin(questions, eq(questions.id, quizQuestionConnections.questionId))
        .groupBy(quizzes.id, languages.id, difficulties.id)
        .orderBy(sql`${quizzes.id} DESC`);
}
