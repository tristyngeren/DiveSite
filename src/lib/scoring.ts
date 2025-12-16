/**
 * Calculates the score for a single dive based on NFHS (High School) rules.
 * 
 * Rules:
 * - 3 Judges: Sum of all scores * Degree of Difficulty (DD).
 * - 5 Judges: Drop highest and lowest scores, sum remaining 3 * DD.
 * - 7 Judges: Drop 2 highest and 2 lowest, sum remaining 3 * DD.
 * - If other counts: This implementation defaults to summing all for <5.
 * 
 * @param judgesScores Array of scores from judges (0-10, usually in 0.5 increments)
 * @param dd Degree of Difficulty
 * @returns The total score for the dive
 */
export function calculateDiveScore(judgesScores: number[], dd: number): number {
    if (!judgesScores || judgesScores.length === 0) return 0;
    if (dd <= 0) return 0;

    let sortedScores = [...judgesScores].sort((a, b) => a - b);
    let scoresToSum = [];

    if (sortedScores.length >= 7) {
        // Drop 2 lowest and 2 highest
        scoresToSum = sortedScores.slice(2, sortedScores.length - 2);
    } else if (sortedScores.length >= 5) {
        // Drop 1 lowest and 1 highest
        scoresToSum = sortedScores.slice(1, sortedScores.length - 1);
    } else {
        // 3 judges (or other), count all
        // Note: NFHS usually requires 3, 5, or 7 judges.
        // If 2 or 1 judge provided (unlikely in meet), we assume raw sum.
        scoresToSum = sortedScores;
    }

    const rawTotal = scoresToSum.reduce((sum, score) => sum + score, 0);
    // Rounding: Standard practice usually rounds to 2 decimal places if needed, 
    // but scores are typically multiples of 0.5, and DD is max 1 decimal usually (e.g. 2.4).
    // The result might have floating point errors, so we fix to 2 decimals.
    const total = rawTotal * dd;

    return parseFloat(total.toFixed(2));
}

/**
 * Validates a dive score input.
 */
export function isValidScore(score: number): boolean {
    return score >= 0 && score <= 10 && score % 0.5 === 0;
}
