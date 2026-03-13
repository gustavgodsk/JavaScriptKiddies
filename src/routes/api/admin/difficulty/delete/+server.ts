import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { deleteDifficulty } from '$lib/server/admin/queries';

export const POST: RequestHandler = async ({ request }) => {
    try {
        const { id } = await request.json();

        if (!id) {
            return json({ error: 'Please provide a difficulty id' }, { status: 400 });
        }

        const result = await deleteDifficulty(id);

        if (!result) {
            return json({ error: 'Invalid difficulty id.' }, { status: 400 });
        }

        return json({
            difficulty: result
        });
    } catch (error) {
        console.error('API Error:', error);
        return json({ error: 'Difficulty deletion failed.' }, { status: 500 });
    }
};
