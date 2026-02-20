import Levenshtein from 'fast-levenshtein';

export function calculateScore(actual, expected) {
    if (!actual || !expected) return 0;

    // Use Unicode property escapes to keep letters from any language (\p{L}) and numbers (\p{N})
    // This supports Hindi, Bengali, Tamil, etc.
    const normalize = (str) => {
        return str.toLowerCase()
            .replace(/[^\p{L}\p{N}\s]/gu, '') // Remove everything except letters, numbers, and spaces
            .replace(/\s+/g, ' ')
            .trim();
    };
    const a = normalize(actual);
    const b = normalize(expected);

    if (a.length === 0) return 0;
    if (a === b) return 100;

    const distance = Levenshtein.get(a, b);
    const maxLength = Math.max(a.length, b.length);
    const score = Math.max(0, ((maxLength - distance) / maxLength) * 100);

    return Math.round(score);
}

export function getDiff(actual, expected) {
    const normalize = (str) => {
        return str.toLowerCase()
            .replace(/[^\p{L}\p{N}\s]/gu, '')
            .replace(/\s+/g, ' ')
            .trim();
    };
    const aWords = normalize(actual).split(' ');
    const bWords = normalize(expected).split(' ');

    // Simple word-by-word diff (alignment can be complex, this is a basic greedy approach)
    // For a real app, we'd use Myers diff algorithm or similar on words.
    // Here we'll just map expected words and check if they exist in actual close by.

    // Actually, let's just mark words as correct if they appear in the right relative order
    // or simple index matching for now.

    // Better approach for MVP:
    // Return expected words, marked as 'matched' or 'missed'.

    const result = [];
    let aIndex = 0;

    for (let i = 0; i < bWords.length; i++) {
        const target = bWords[i];
        let found = false;

        // Look ahead a bit in actual transcript
        for (let j = aIndex; j < Math.min(aIndex + 3, aWords.length); j++) {
            if (aWords[j] === target) {
                found = true;
                aIndex = j + 1; // Advance actual pointer
                break;
            }
            // Check for close match (typo tolerance)
            if (Levenshtein.get(aWords[j], target) <= 2) {
                found = true;
                aIndex = j + 1;
                break;
            }
        }

        result.push({
            word: target,
            status: found ? 'correct' : 'incorrect'
        });
    }

    return result;
}
