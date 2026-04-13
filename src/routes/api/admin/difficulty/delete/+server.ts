import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { AdminConflictError, deleteDifficulty } from '$lib/server/admin/queries';
import { parseStringId } from '$lib/server/admin/validation';
import { ZodError } from 'zod';

export const POST: RequestHandler = async ({ request }) => {
    try {
        const result = await deleteDifficulty(parseStringId(await request.json()));

        return json({
            difficulty: result
        });
    } catch (error) {
        if (error instanceof ZodError) {
            return json({ error: error.issues[0]?.message ?? 'Invalid difficulty id.' }, { status: 400 });
        }
        if (error instanceof AdminConflictError) {
            return json({ error: error.message }, { status: 409 });
        }
        console.error('API Error:', error);
        return json({ error: 'Difficulty deletion failed.' }, { status: 500 });
    }
};
