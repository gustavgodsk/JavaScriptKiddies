import { json } from '@sveltejs/kit';
import { pool } from '$lib/server/db.js';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
    try {
        const { choiceId } = await request.json();

        if (!choiceId) {
            return json({ error: 'Please select an answer.' }, { status: 400 });
        }

        const selectQuery = `
            SELECT c.is_correct, c.question_id, q.explanation 
            FROM choices c
            JOIN questions q ON c.question_id = q.id
            WHERE c.id = $1
        `;
        const selectResult = await pool.query(selectQuery, [choiceId]);

        if (selectResult.rows.length === 0) {
            return json({ error: 'Invalid choice.' }, { status: 400 });
        }

        const { is_correct, question_id, explanation } = selectResult.rows[0];

        const updateQuery = `
            UPDATE questions 
            SET total_attempts = total_attempts + 1,
                correct_attempts = correct_attempts + $1::int
            WHERE id = $2
        `;

        const correctIncrement = is_correct ? 1 : 0;

        await pool.query(updateQuery, [correctIncrement, question_id]);

        return json({
            success: true,
            isCorrect: is_correct,
            explanation: explanation
        });
    } catch (error) {
        console.error('Validation API Error:', error);
        return json({ error: 'Validation failed.' }, { status: 500 });
    }
};
