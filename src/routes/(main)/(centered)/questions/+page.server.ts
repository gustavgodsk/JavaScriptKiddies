import { getAllClientQuestions } from '$lib/server/get-queries';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const questions = await getAllClientQuestions();
    if (!questions) error(404, 'Questions not found');

    return { questions };
};
