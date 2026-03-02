import type { PageServerLoad } from './$types';
import { getClientQuestionsByQuizSlug } from '$lib/server/get-queries';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
    const questions = await getClientQuestionsByQuizSlug(params.slug);

    if (!questions || questions.length === 0) {
        error(404, 'Quiz not found or has no questions');
    }

    return {
        questions
    };
};
