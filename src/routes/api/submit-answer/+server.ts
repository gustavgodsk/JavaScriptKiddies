import { json } from '@sveltejs/kit';
import { verifyAndUpdateAnswer } from '$lib/server/set-queries';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
    try {
        const { choiceId } = await request.json();

        if (!choiceId) {
            return json({ error: 'Please select an answer.' }, { status: 400 });
        }

        const result = await verifyAndUpdateAnswer(choiceId);

        if (!result) {
            return json({ error: 'Invalid choice.' }, { status: 400 });
        }

        return json({
            success: true,
            isCorrect: result.isCorrect,
            explanation: result.explanation
        });
    } catch (error) {
        console.error('Validation API Error:', error);
        return json({ error: 'Validation failed.' }, { status: 500 });
    }
};
