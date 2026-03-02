import type { LayoutServerLoad } from './$types';
import { pool } from '$lib/server/db.js';
import type { Quiz } from '$lib/model/quiz';
import type { Question } from '$lib/model/question';
import type { Language } from '$lib/model/language';
import type { Difficulty } from '$lib/model/difficulty';
import type { Choice } from '$lib/model/choice'; // Note: using the full Choice interface here for admins

export interface AdminInfo {
    quizzes: Quiz[];
    questions: Question[];
    languages: Language[];
    difficulties: Difficulty[];
}

export const load: LayoutServerLoad = async (): Promise<AdminInfo> => {
    // 1. Define all our queries
    const languagesQuery = `SELECT id, title, code FROM languages ORDER BY title ASC;`;

    const difficultiesQuery = `SELECT id, title, level FROM difficulties ORDER BY level ASC;`;

    // Updated to handle the many-to-many junction table & includes the difficulty object
    const quizzesQuery = `
        SELECT 
            q.id,
            q.title,
            q.description,
            q.slug,
            json_build_object('id', l.id, 'title', l.title, 'code', l.code) as language,
            json_build_object('id', d.id, 'title', d.title, 'level', d.level) as difficulty,
            COALESCE(SUM(qst.total_attempts), 0)::int as total_quiz_attempts,
            CASE 
                WHEN SUM(qst.total_attempts) > 0 
                THEN ROUND((SUM(qst.correct_attempts)::numeric / SUM(qst.total_attempts)) * 100, 1)::float
                ELSE 0 
            END as success_rate
        FROM quizzes q
        LEFT JOIN languages l ON q.language_id = l.id
        LEFT JOIN difficulties d ON q.difficulty_id = d.id
        LEFT JOIN quiz_questions qq ON qq.quiz_id = q.id
        LEFT JOIN questions qst ON qst.id = qq.question_id
        GROUP BY q.id, l.id, d.id
        ORDER BY q.id DESC;
    `;

    const questionsQuery = `
        SELECT 
            q.id, 
            q.title, 
            q.description, 
            q.code_snippet, 
            q.total_attempts, 
            q.correct_attempts,
            q.slug,
            q.explanation,
            json_build_object('id', l.id, 'title', l.title, 'code', l.code) as language,
            json_build_object('id', d.id, 'title', d.title, 'level', d.level) as difficulty
        FROM questions q
        LEFT JOIN languages l ON q.language_id = l.id
        LEFT JOIN difficulties d ON q.difficulty_id = d.id
        ORDER BY q.id DESC;
    `;

    // Fetching ALL choices so we can attach them to questions in memory.
    // We include 'is_correct' here since this is for the Admin view.
    const choicesQuery = `SELECT id, question_id, choice_text, is_correct FROM choices;`;

    // 2. Execute all queries concurrently for maximum performance
    const [langResult, diffResult, quizResult, questResult, choiceResult] = await Promise.all([
        pool.query<Language>(languagesQuery),
        pool.query<Difficulty>(difficultiesQuery),
        pool.query<Quiz>(quizzesQuery),
        pool.query<Question>(questionsQuery),
        pool.query<Choice>(choicesQuery)
    ]);

    // 3. Map choices to their respective questions
    const allChoices = choiceResult.rows;
    const questionsWithChoices = questResult.rows.map((question) => ({
        ...question,
        choices: allChoices.filter((c) => c.question_id === question.id)
    }));

    // 4. Return the data perfectly matching the AdminInfo interface
    return {
        languages: langResult.rows,
        difficulties: diffResult.rows,
        quizzes: quizResult.rows,
        questions: questionsWithChoices
    };
};
