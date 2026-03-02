import { getClientQuestionBySlug } from '$lib/server/get-queries';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
    const question = await getClientQuestionBySlug(params.slug);
    if (!question) error(404, 'Question not found');

    return { question };
};
