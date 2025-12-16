'use server'

import { writeClient } from "@/sanity/lib/write-client"
import { revalidatePath } from "next/cache"

export type DiveRow = {
    diveNumber: string;
    position: string; // A, B, C, D
    description?: string;
    difficulty: number;
    judgesScores: number[];
    totalScore: number;
}

export async function saveDiveSheet(meetId: string, diverId: string, dives: DiveRow[]) {
    // 1. Delete existing scores for this diver + meet to avoid duplicates
    //    (In a real app, we might update existing IDs, but delete-recreate is simpler for a sheet)
    //    Note: Sanity delete is async.

    // We need to fetch existing IDs first to delete them
    // This is a bit heavy. Alternatively, we just create new ones and maybe we should store "Sheet" as a single object?
    // The user originally asked for "Scores" as separate entities.
    // Let's stick to creating individual Score documents as per the schema, but we need to handle updates.
    // For MVP, deleting all old scores for this pair is acceptable cleanliness.

    /* 
       QUERY: *[_type == "score" && meet._ref == $meetId && diver._ref == $diverId]._id
    */
    const existingScores = await writeClient.fetch(
        `*[_type == "score" && meet._ref == $meetId && diver._ref == $diverId]._id`,
        { meetId, diverId }
    );

    const transaction = writeClient.transaction();

    // Delete existing
    existingScores.forEach((id: string) => {
        transaction.delete(id);
    });

    // Create new
    dives.forEach((dive) => {
        // Only save rows that have data (e.g. at least a dive number or score)
        if (dive.diveNumber || dive.totalScore > 0) {
            transaction.create({
                _type: 'score',
                meet: { _type: 'reference', _ref: meetId },
                diver: { _type: 'reference', _ref: diverId },
                diveNumber: dive.diveNumber + dive.position, // Combine number and position e.g. "101A"
                difficulty: dive.difficulty,
                judgesScores: dive.judgesScores,
                totalScore: dive.totalScore
            });
        }
    });

    await transaction.commit();

    revalidatePath(`/meets/${meetId}`);
    revalidatePath(`/divers/${diverId}`);
}
