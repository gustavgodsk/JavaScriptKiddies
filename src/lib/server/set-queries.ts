import { eq, sql } from 'drizzle-orm';
import { db } from './db';
import { choices, questions } from './db/schema';

export async function verifyAndUpdateAnswer(choiceId: number) {
    const choiceResult = await db
        .select({
            isCorrect: choices.isCorrect,
            questionId: choices.questionId,
            explanation: questions.explanation
        })
        .from(choices)
        .innerJoin(questions, eq(choices.questionId, questions.id))
        .where(eq(choices.id, choiceId))
        .limit(1);

    if (!choiceResult.length) return null;
    const { isCorrect, questionId, explanation } = choiceResult[0];

    await db
        .update(questions)
        .set({
            totalAttempts: sql`${questions.totalAttempts} + 1`,
            correctAttempts: sql`${questions.correctAttempts} + ${isCorrect ? 1 : 0}`
        })
        .where(eq(questions.id, questionId));

    return { isCorrect, explanation };
}
