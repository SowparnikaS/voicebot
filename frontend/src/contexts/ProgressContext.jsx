import React, { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

const INITIAL_PROGRESS = {
    pronunciationScores: [], // Array of { lessonId, score, date }
    completedLessons: [], // Array of lesson IDs
    vocabLearned: 0,
    completedDialogues: 0,
    streakCount: 0,
    lastPracticeDate: null
};

export function ProgressProvider({ children }) {
    const [progress, setProgress] = useState(() => {
        const saved = localStorage.getItem('userProgress');
        return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
    });

    useEffect(() => {
        localStorage.setItem('userProgress', JSON.stringify(progress));
    }, [progress]);

    // Check streak on mount
    useEffect(() => {
        const checkStreak = () => {
            if (!progress.lastPracticeDate) return;

            const lastDate = new Date(progress.lastPracticeDate);
            const today = new Date();
            const diffTime = Math.abs(today - lastDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            // If more than 1 day has passed (yesterday vs today is 0 or 1 depending on calc), reset streak
            // Simple logic: if last practice was not today and not yesterday, reset.

            const isToday = lastDate.toDateString() === today.toDateString();
            const isYesterday = new Date(today.setDate(today.getDate() - 1)).toDateString() === lastDate.toDateString();

            if (!isToday && !isYesterday) {
                setProgress(prev => ({ ...prev, streakCount: 0 }));
            }
        };

        checkStreak();
    }, []);

    const addScore = (lessonId, score, type = 'lesson') => {
        const today = new Date().toISOString();

        setProgress(prev => {
            const newScores = [...prev.pronunciationScores, { lessonId, score, date: today }];
            const newCompleted = score >= 60 && !prev.completedLessons.includes(lessonId)
                ? [...prev.completedLessons, lessonId]
                : prev.completedLessons;

            // Streak Logic
            let newStreak = prev.streakCount;
            let lastDate = prev.lastPracticeDate;
            const todayDate = new Date().toDateString();
            const lastPracticeDateObj = lastDate ? new Date(lastDate) : null;

            // If practiced today, don't change streak. If yesterday, increment. If null, set 1.
            if (!lastPracticeDateObj || lastPracticeDateObj.toDateString() !== todayDate) {
                // If it was yesterday, increment. Or if it's the first time.
                // Actually if it was yesterday, increment. If older, reset to 1. 
                // But we already reset to 0 on mount if older. So we just need to increment if 0 or if yesterday.
                // Simplified: Just increment if not today.
                newStreak += 1;
            }

            return {
                ...prev,
                pronunciationScores: newScores,
                completedLessons: newCompleted,
                streakCount: newStreak,
                lastPracticeDate: today
            };
        });
    };

    const updateMilestones = (type) => {
        setProgress(prev => {
            if (type === 'vocab') return { ...prev, vocabLearned: prev.vocabLearned + 1 };
            if (type === 'dialogue') return { ...prev, completedDialogues: prev.completedDialogues + 1 };
            return prev;
        });
    }

    return (
        <ProgressContext.Provider value={{ progress, addScore, updateMilestones }}>
            {children}
        </ProgressContext.Provider>
    );
}

export function useProgress() {
    const context = useContext(ProgressContext);
    if (!context) {
        throw new Error('useProgress must be used within a ProgressProvider');
    }
    return context;
}
