import type { PageServerLoad } from './$types';
import { pool } from '$lib/server/db.js';
import type { ClientQuestion } from '$lib/model/question';
import type { ClientChoice } from '$lib/model/choice';

/**
 * Returns specific question based on param title (excluding correct choice, explanation)
 */
export const load: PageServerLoad = async ({ params }) => {
    // 1. Fetch the question by TITLE and build the nested Language & Difficulty objects
    const questionQuery = `
        SELECT 
            q.id, 
            q.title, 
            q.description, 
            q.code_snippet, 
            q.total_attempts, 
            q.correct_attempts,
            q.slug,
            json_build_object('id', l.id, 'title', l.title, 'code', l.code) as language,
            json_build_object('id', d.id, 'title', d.title, 'level', d.level) as difficulty
        FROM questions q
        LEFT JOIN languages l ON q.language_id = l.id
        LEFT JOIN difficulties d ON q.difficulty_id = d.id
        WHERE q.slug = $1
    `;

    // Pass params.title to match the WHERE q.title = $1 clause
    const qResult = await pool.query<ClientQuestion>(questionQuery, [params.slug]);
    const questions = qResult.rows;

    if (questions.length === 0) return { questions: [] };

    const questionIds = questions.map((q) => q.id);

    // 2. Fetch the choices for these questions.
    // Notice we DO NOT select 'is_correct'. The database keeps it a secret!
    const choicesQuery = ` 
        SELECT id, question_id, choice_text
        FROM choices 
        WHERE question_id = ANY($1::int[])
    `;

    const cResult = await pool.query<ClientChoice>(choicesQuery, [questionIds]);
    const allChoices = cResult.rows;

    // 3. Map the choices to the question
    const safeQuestions = questions.map((question) => {
        const questionChoices = allChoices.filter((c) => c.question_id === question.id);

        return {
            ...question,
            choices: questionChoices // No need to destructure, it's already safe!
        };
    });

    return {
        question: safeQuestions[0]
    };
};
