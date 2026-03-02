import { getAllQuizzesWithStats } from '$lib/server/get-queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const quizzes = await getAllQuizzesWithStats();
    return { quizzes };
};
