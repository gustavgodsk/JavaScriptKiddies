import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { saveDifficulty } from '$lib/server/admin/queries';

export const POST: RequestHandler = async ({ request }) => {
    try {
        const { difficulty } = await request.json();

        if (!difficulty) {
            return json({ error: 'Please provide a difficulty object' }, { status: 400 });
        }

        const result = await saveDifficulty(difficulty);

        if (!result) {
            return json({ error: 'Invalid difficulty.' }, { status: 400 });
        }

        return json({
            difficulty: result
        });
    } catch (error) {
        console.error('API Error:', error);
        return json({ error: 'Difficulty save failed.' }, { status: 500 });
    }
};
