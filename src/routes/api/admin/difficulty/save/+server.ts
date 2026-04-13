import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { saveDifficulty } from '$lib/server/admin/queries';
import { parseDifficultyInput } from '$lib/server/admin/validation';
import { ZodError } from 'zod';

export const POST: RequestHandler = async ({ request }) => {
    try {
        const { difficulty } = await request.json();
        const validatedDifficulty = parseDifficultyInput(difficulty);
        const result = await saveDifficulty(validatedDifficulty);

        return json({
            difficulty: result
        });
    } catch (error) {
        if (error instanceof ZodError) {
            return json({ error: error.issues[0]?.message ?? 'Invalid difficulty payload.' }, { status: 400 });
        }
        console.error('API Error:', error);
        return json({ error: 'Difficulty save failed.' }, { status: 500 });
    }
};
