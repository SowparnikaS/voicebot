// In a real app, this would use an LLM or pre-computed summaries.
// Here we simulate it by removing "filler" words or just taking the first half for demo purposes, 
// OR we expect the lesson data to have a 'concise' field.

export function getScaledContent(lesson, isScaled) {
    if (!isScaled) return lesson;

    // Simulate compression logic if no pre-computed field
    const conciseText = lesson.conciseText || compressText(lesson.targetText);
    const concisePronunciation = lesson.concisePronunciation || lesson.pronunciation; // In real app, re-generate phonetics

    return {
        ...lesson,
        targetText: conciseText,
        pronunciation: concisePronunciation,
        translation: lesson.conciseTranslation || lesson.translation,
        isScaled: true
    };
}

function compressText(text) {
    // Mock compression: Remove polite markers or simplify
    // e.g. "Vorrei un caffè per favore" -> "Un caffè"

    const rules = [
        { from: /per favore/gi, to: "" },
        { from: /please/gi, to: "" },
        { from: /i would like/gi, to: "want" },
        { from: /vorrei/gi, to: "" },
    ];

    let result = text;
    rules.forEach(r => {
        result = result.replace(r.from, r.to);
    });

    return result.trim() || text; // Fallback if empty
}
