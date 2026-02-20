// Simplified SM-2 Algorithm for Spaced Repetition
// https://en.wikipedia.org/wiki/SuperMemo#Description_of_SM-2_algorithm

export const SRS = {
    // Initialize a new item
    createItem: (id) => ({
        id,
        interval: 0,
        repetition: 0,
        efactor: 2.5,
        dueDate: new Date().toISOString(),
    }),

    // Calculate next review schedule
    // Grade: 0-5 (0 = blackout, 3 = pass, 5 = perfect)
    review: (item, grade) => {
        let nextInterval;
        let nextRepetition;
        let nextEfactor;

        if (grade >= 3) {
            if (item.repetition === 0) {
                nextInterval = 1;
            } else if (item.repetition === 1) {
                nextInterval = 6;
            } else {
                nextInterval = Math.round(item.interval * item.efactor);
            }
            nextRepetition = item.repetition + 1;
        } else {
            nextInterval = 1;
            nextRepetition = 0;
        }

        // Update E-Factor
        // EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
        nextEfactor = item.efactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
        if (nextEfactor < 1.3) nextEfactor = 1.3;

        const nextDueDate = new Date();
        nextDueDate.setDate(nextDueDate.getDate() + nextInterval);

        return {
            ...item,
            interval: nextInterval,
            repetition: nextRepetition,
            efactor: nextEfactor,
            dueDate: nextDueDate.toISOString(),
            lastReviewed: new Date().toISOString(),
        };
    },

    // Check if an item is due
    isDue: (item) => {
        return new Date(item.dueDate) <= new Date();
    }
};
