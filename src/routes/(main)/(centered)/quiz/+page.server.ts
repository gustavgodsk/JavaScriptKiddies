import type { PageServerLoad } from './$types';
import { pool } from '$lib/server/db.js';
import type { Quiz } from '$lib/model/quiz';

// LOAD ALL QUIZZES
export const load: PageServerLoad = async () => {
    const query = `
        SELECT 
            q.id,
            q.title,
            q.description,
            q.slug,
            json_build_object( 'id', l.id, 'title', l.title, 'code', l.code) as language,
            
            COALESCE(SUM(qst.total_attempts), 0)::int as total_quiz_attempts,
            CASE 
                WHEN SUM(qst.total_attempts) > 0 
                THEN ROUND((SUM(qst.correct_attempts)::numeric / SUM(qst.total_attempts)) * 100, 1)::float
                ELSE 0 
            END as success_rate
            
        FROM quizzes q
        -- Join the languages table to get access to its columns
        JOIN languages l ON q.language_id = l.id
        LEFT JOIN quiz_questions qq ON qq.quiz_id = q.id        
        LEFT JOIN questions qst ON qst.id = qq.question_id      
        
        -- Because we used aggregate functions (SUM), we must group by all non-aggregated columns
        GROUP BY q.id, l.id, l.title, l.code
        ORDER BY q.id DESC;
    `;

    const result = await pool.query<Quiz>(query);

    return {
        quizzes: result.rows
    };
};

// TODO: LOAD ALL LANGUAGES
