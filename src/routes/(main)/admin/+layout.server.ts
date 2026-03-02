import type { LayoutServerLoad } from './$types';
import {
    getAdminQuestions,
    getAdminQuizzes,
    getAllLanguages,
    getAllDifficulties
} from '$lib/server/get-queries';

export const load: LayoutServerLoad = async () => {
    const [languages, difficulties, quizzes, questions] = await Promise.all([
        getAllLanguages(),
        getAllDifficulties(),
        getAdminQuizzes(),
        getAdminQuestions()
    ]);

    return {
        languages,
        difficulties,
        quizzes,
        questions
    };
};
