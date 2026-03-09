// TODO: QUERY HELPER FUNCTIONS FOR ADMIN PAGE
// Insert/update quiz
// Insert/update question
// Insert/update choice
// Insert/update language
// Insert/update difficulty

import { eq } from 'drizzle-orm';
import { db } from '../db';
import { difficulties } from '../db/schema';
import type { Difficulty } from '../db/types';

export async function saveDifficulty(data: Difficulty): Promise<Difficulty> {
    const [result] = await db
        .insert(difficulties)
        .values(data)
        .onConflictDoUpdate({
            target: difficulties.id,
            set: {
                title: data.title,
                level: data.level
            }
        })
        .returning();

    if (!result) {
        throw new Error('Failed to save difficulty');
    }

    return result;
}

export async function deleteDifficulty(id: string): Promise<string> {
    const [result] = await db
        .delete(difficulties)
        .where(eq(difficulties.id, id))
        .returning({ id: difficulties.id });

    if (!result) throw new Error('DB Query error: Failed to delete difficulty');
    return result.id;
}
