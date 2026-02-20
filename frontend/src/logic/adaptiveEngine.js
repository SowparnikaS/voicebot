export const DIFFICULTY_LEVELS = {
    BEGINNER: 'beginner',
    INTERMEDIATE: 'intermediate',
    ADVANCED: 'advanced',
};

// Thresholds for promotion/demotion
const PROMOTION_THRESHOLD = 90; // Avg score > 90%
const DEMOTION_THRESHOLD = 60;  // Avg score < 60%
const CHECK_INTERVAL = 5;       // Check every 5 lessons

export const AdaptiveEngine = {
    // Calculate new level based on recent history of scores (array of numbers 0-100)
    adjustLevel: (currentLevel, recentScores) => {
        if (recentScores.length < CHECK_INTERVAL) return currentLevel;

        const avgScore = recentScores.reduce((a, b) => a + b, 0) / recentScores.length;

        if (currentLevel === DIFFICULTY_LEVELS.BEGINNER && avgScore >= PROMOTION_THRESHOLD) {
            return DIFFICULTY_LEVELS.INTERMEDIATE;
        }

        if (currentLevel === DIFFICULTY_LEVELS.INTERMEDIATE) {
            if (avgScore >= PROMOTION_THRESHOLD) return DIFFICULTY_LEVELS.ADVANCED;
            if (avgScore <= DEMOTION_THRESHOLD) return DIFFICULTY_LEVELS.BEGINNER;
        }

        if (currentLevel === DIFFICULTY_LEVELS.ADVANCED && avgScore <= DEMOTION_THRESHOLD) {
            return DIFFICULTY_LEVELS.INTERMEDIATE;
        }

        return currentLevel;
    },

    // Get difficulty parameters (e.g. speed of TTS, strictness of scoring)
    getParameters: (level) => {
        switch (level) {
            case DIFFICULTY_LEVELS.BEGINNER:
                return { ttsRate: 0.8, strictness: 0.7, showTranslation: true };
            case DIFFICULTY_LEVELS.INTERMEDIATE:
                return { ttsRate: 1.0, strictness: 0.85, showTranslation: false }; // Hide translation first
            case DIFFICULTY_LEVELS.ADVANCED:
                return { ttsRate: 1.2, strictness: 1.0, showTranslation: false };
            default:
                return { ttsRate: 1.0, strictness: 0.8, showTranslation: true };
        }
    }
};
