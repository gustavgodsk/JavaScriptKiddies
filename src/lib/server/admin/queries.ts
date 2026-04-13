import { and, eq, inArray, sql } from 'drizzle-orm';
import { db } from '../db';
import { choices, difficulties, languages, questions, quizQuestionConnections, quizzes } from '../db/schema';
import type {
    AdminDifficultyInput,
    AdminLanguageInput,
    AdminQuestionInput,
    AdminQuizInput,
    Difficulty,
    Language
} from '../db/types';

export class AdminConflictError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'AdminConflictError';
    }
}

export async function saveDifficulty(data: AdminDifficultyInput): Promise<Difficulty> {
    const [result] = await db
        .insert(difficulties)
        .values(data)
        .onConflictDoUpdate({
            target: difficulties.id,
            set: {
                title: data.title,
                level: data.level,
                color: data.color ?? 'blue'
            }
        })
        .returning();

    if (!result) {
        throw new Error('Failed to save difficulty');
    }

    return result;
}

export async function saveLanguage(data: AdminLanguageInput): Promise<Language> {
    const [result] = await db
        .insert(languages)
        .values(data)
        .onConflictDoUpdate({
            target: languages.id,
            set: {
                title: data.title,
                code: data.code,
                iconCode: data.iconCode ?? 'material-symbols:code'
            }
        })
        .returning();

    if (!result) {
        throw new Error('Failed to save language');
    }

    return result;
}

export async function deleteDifficulty(id: string): Promise<string> {
    const [questionsResult] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(questions)
        .where(eq(questions.difficultyId, id));
    const [quizzesResult] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(quizzes)
        .where(eq(quizzes.difficultyId, id));
    const questionCount = questionsResult?.count ?? 0;
    const quizCount = quizzesResult?.count ?? 0;

    if (questionCount > 0 || quizCount > 0) {
        throw new AdminConflictError(
            `Cannot delete difficulty "${id}" while it is used by ${questionCount} questions and ${quizCount} quizzes.`
        );
    }

    const [result] = await db
        .delete(difficulties)
        .where(eq(difficulties.id, id))
        .returning({ id: difficulties.id });

    if (!result) throw new Error('DB Query error: Failed to delete difficulty');
    return result.id;
}

export async function deleteLanguage(id: string): Promise<string> {
    const [questionsResult] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(questions)
        .where(eq(questions.languageId, id));
    const [quizzesResult] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(quizzes)
        .where(eq(quizzes.languageId, id));
    const questionCount = questionsResult?.count ?? 0;
    const quizCount = quizzesResult?.count ?? 0;

    if (questionCount > 0 || quizCount > 0) {
        throw new AdminConflictError(
            `Cannot delete language "${id}" while it is used by ${questionCount} questions and ${quizCount} quizzes.`
        );
    }

    const [result] = await db.delete(languages).where(eq(languages.id, id)).returning({ id: languages.id });

    if (!result) {
        throw new Error('DB Query error: Failed to delete language');
    }

    return result.id;
}

export async function saveQuestion(data: AdminQuestionInput) {
    const result = await db.transaction(async (tx) => {
        let questionId = data.id;

        if (questionId) {
            const [updatedQuestion] = await tx
                .update(questions)
                .set({
                    title: data.title,
                    description: data.description,
                    codeSnippet: data.codeSnippet ?? null,
                    languageId: data.languageId,
                    difficultyId: data.difficultyId,
                    explanation: data.explanation ?? null,
                    slug: data.slug
                })
                .where(eq(questions.id, questionId))
                .returning({ id: questions.id });

            questionId = updatedQuestion?.id;
        } else {
            const [createdQuestion] = await tx
                .insert(questions)
                .values({
                    title: data.title,
                    description: data.description,
                    codeSnippet: data.codeSnippet ?? null,
                    languageId: data.languageId,
                    difficultyId: data.difficultyId,
                    explanation: data.explanation ?? null,
                    slug: data.slug
                })
                .returning({ id: questions.id });

            questionId = createdQuestion?.id;
        }

        if (!questionId) {
            throw new Error('Failed to save question');
        }

        const existingChoices = await tx.query.choices.findMany({
            where: eq(choices.questionId, questionId),
            columns: { id: true }
        });

        const incomingChoiceIds = data.choices
            .map((choice) => choice.id)
            .filter((choiceId): choiceId is number => typeof choiceId === 'number');

        for (const choice of data.choices) {
            if (choice.id) {
                await tx
                    .update(choices)
                    .set({
                        choiceText: choice.choiceText,
                        isCorrect: choice.isCorrect
                    })
                    .where(and(eq(choices.id, choice.id), eq(choices.questionId, questionId)));
                continue;
            }

            await tx.insert(choices).values({
                questionId,
                choiceText: choice.choiceText,
                isCorrect: choice.isCorrect
            });
        }

        const idsToDelete = existingChoices
            .map((choice) => choice.id)
            .filter((choiceId) => !incomingChoiceIds.includes(choiceId));

        if (idsToDelete.length > 0) {
            await tx
                .delete(choices)
                .where(and(eq(choices.questionId, questionId), inArray(choices.id, idsToDelete)));
        }

        return questionId;
    });

    const savedQuestion = await db.query.questions.findFirst({
        where: eq(questions.id, result),
        with: {
            language: true,
            difficulty: true,
            choices: true
        }
    });

    if (!savedQuestion) {
        throw new Error('Failed to load saved question');
    }

    return savedQuestion;
}

export async function deleteQuestion(id: number): Promise<number> {
    const [usageResult] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(quizQuestionConnections)
        .where(eq(quizQuestionConnections.questionId, id));
    const usageCount = usageResult?.count ?? 0;
    if (usageCount > 0) {
        throw new AdminConflictError(
            `Cannot delete question #${id} while it is connected to ${usageCount} quizzes.`
        );
    }

    const [result] = await db.transaction(async (tx) => {
        await tx.delete(choices).where(eq(choices.questionId, id));
        return await tx.delete(questions).where(eq(questions.id, id)).returning({ id: questions.id });
    });

    if (!result) {
        throw new Error('DB Query error: Failed to delete question');
    }

    return result.id;
}

export async function saveQuiz(data: AdminQuizInput) {
    const quizId = await db.transaction(async (tx) => {
        let savedQuizId = data.id;

        if (savedQuizId) {
            const [updatedQuiz] = await tx
                .update(quizzes)
                .set({
                    title: data.title,
                    description: data.description ?? null,
                    languageId: data.languageId ?? null,
                    difficultyId: data.difficultyId ?? null,
                    slug: data.slug
                })
                .where(eq(quizzes.id, savedQuizId))
                .returning({ id: quizzes.id });

            savedQuizId = updatedQuiz?.id;
        } else {
            const [createdQuiz] = await tx
                .insert(quizzes)
                .values({
                    title: data.title,
                    description: data.description ?? null,
                    languageId: data.languageId ?? null,
                    difficultyId: data.difficultyId ?? null,
                    slug: data.slug
                })
                .returning({ id: quizzes.id });

            savedQuizId = createdQuiz?.id;
        }

        if (!savedQuizId) {
            throw new Error('Failed to save quiz');
        }

        if (data.questionIds.length > 0) {
            const linkedQuestions = await tx
                .select({ id: questions.id })
                .from(questions)
                .where(inArray(questions.id, data.questionIds));

            if (linkedQuestions.length !== data.questionIds.length) {
                throw new Error('One or more selected questions do not exist.');
            }
        }

        await tx.delete(quizQuestionConnections).where(eq(quizQuestionConnections.quizId, savedQuizId));

        if (data.questionIds.length > 0) {
            await tx.insert(quizQuestionConnections).values(
                data.questionIds.map((questionId) => ({
                    quizId: savedQuizId!,
                    questionId
                }))
            );
        }

        return savedQuizId;
    });

    const savedQuiz = await db.query.quizzes.findFirst({
        where: eq(quizzes.id, quizId),
        with: {
            language: true,
            difficulty: true,
            quizQuestionConnections: {
                columns: {
                    questionId: true
                }
            }
        }
    });

    if (!savedQuiz) {
        throw new Error('Failed to load saved quiz');
    }

    return savedQuiz;
}

export async function deleteQuiz(id: number): Promise<number> {
    const [result] = await db.transaction(async (tx) => {
        await tx.delete(quizQuestionConnections).where(eq(quizQuestionConnections.quizId, id));
        return await tx.delete(quizzes).where(eq(quizzes.id, id)).returning({ id: quizzes.id });
    });

    if (!result) {
        throw new Error('DB Query error: Failed to delete quiz');
    }

    return result.id;
}
