import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Check, X, RotateCcw } from 'lucide-react';
import { cn } from '../lib/utils';
import { SRS } from '../logic/srsSystem';
import { useSpeech } from '../hooks/useSpeech';
import { useLanguage } from '../contexts/LanguageContext';
import { LESSON_CONTENT } from '../data/lessons';

export default function VocabularyDrills() {
    const { currentLanguage } = useLanguage();
    const VOCAB_LIST = LESSON_CONTENT[currentLanguage].vocabulary;

    const [items, setItems] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 });
    const [isSessionComplete, setIsSessionComplete] = useState(false);
    const { speak } = useSpeech();

    useEffect(() => {
        // Initialize session with some items
        // In real app, filter VOCAB_LIST by SRS.isDue()
        const sessionItems = VOCAB_LIST.map(v => {
            const stored = localStorage.getItem(`srs_${v.id}_${currentLanguage}`); // Namespace by language
            const srsData = stored ? JSON.parse(stored) : SRS.createItem(v.id);
            return { ...v, srs: srsData };
        });

        setItems(sessionItems);
        setCurrentIndex(0);
        setIsSessionComplete(false);
        setSessionStats({ correct: 0, total: 0 });
    }, [currentLanguage]);

    const handleGrade = (grade) => {
        const currentItem = items[currentIndex];
        const updatedSrs = SRS.review(currentItem.srs, grade);

        // Save progress
        localStorage.setItem(`srs_${currentItem.id}`, JSON.stringify(updatedSrs));

        // Update stats
        if (grade >= 3) {
            setSessionStats(prev => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }));
        } else {
            setSessionStats(prev => ({ ...prev, total: prev.total + 1 }));
        }

        // Next item or finish
        if (currentIndex < items.length - 1) {
            setIsFlipped(false);
            setTimeout(() => setCurrentIndex(prev => prev + 1), 200);
        } else {
            setIsSessionComplete(true);
        }
    };

    const currentItem = items[currentIndex];

    if (!currentItem) return <div className="p-8 text-center text-primary-700/50 font-medium italic">Loading vocab...</div>;

    if (isSessionComplete) {
        return (
            <div className="max-w-md mx-auto mt-20 text-center space-y-8">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-surface border border-primary-300/50 rounded-3xl p-10 shadow-2xl vintage-photo"
                >
                    <h2 className="text-3xl font-display font-bold text-primary-950 mb-2">Session Complete!</h2>
                    <p className="text-primary-700/70 mb-8 font-medium italic">You reviewed {sessionStats.total} words.</p>

                    <div className="flex justify-center mb-8">
                        <div className="w-32 h-32 rounded-full border-4 border-primary-600 flex items-center justify-center text-4xl font-display font-bold text-primary-700 bg-primary-50">
                            {Math.round((sessionStats.correct / sessionStats.total) * 100)}%
                        </div>
                    </div>

                    <button
                        onClick={() => window.location.reload()}
                        className="flex items-center justify-center gap-2 w-full py-4 bg-primary-900 hover:bg-primary-950 text-primary-50 rounded-xl font-bold transition-all shadow-lg active:scale-95"
                    >
                        <RotateCcw size={20} />
                        <span>Review Again</span>
                    </button>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="max-w-md mx-auto mt-10 space-y-6">
            <div className="flex justify-between items-center text-primary-700/60 text-sm font-bold uppercase tracking-widest">
                <span>Card {currentIndex + 1} of {items.length}</span>
                <span>SRS Enabled</span>
            </div>

            {/* Flashcard */}
            <div className="relative h-80 w-full perspective-1000 group cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                <motion.div
                    className="w-full h-full relative preserve-3d transition-all duration-500"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                >
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden bg-surface border border-primary-300 rounded-3xl flex flex-col items-center justify-center p-8 shadow-xl">
                        <span className="text-primary-700/50 text-sm font-bold uppercase tracking-widest mb-4">Translate this</span>
                        <h2 className="text-4xl font-display font-bold text-primary-950">{currentItem.translation}</h2>
                        <p className="mt-4 text-primary-700/40 text-sm italic font-medium">(Click to flip)</p>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 backface-hidden bg-white/90 border-2 border-primary-500 rounded-3xl flex flex-col items-center justify-center p-8 shadow-2xl rotate-y-180">
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-4xl font-display font-bold text-primary-950">{currentItem.word}</h2>
                            <button
                                onClick={(e) => { e.stopPropagation(); speak(currentItem.word, currentLanguage); }}
                                className="p-2 bg-primary-100 rounded-full hover:bg-primary-200 text-primary-800 transition-colors"
                            >
                                <Volume2 size={24} />
                            </button>
                        </div>
                        <p className="text-primary-700 font-bold text-xl italic">{currentItem.pronunciation}</p>
                    </div>
                </motion.div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-2 gap-4">
                <button
                    disabled={!isFlipped}
                    onClick={() => handleGrade(1)} // Hard/Incorrect
                    className="flex items-center justify-center gap-2 py-4 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-xl font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    <X size={20} />
                    <span>Incorrect / Hard</span>
                </button>

                <button
                    disabled={!isFlipped}
                    onClick={() => handleGrade(4)} // Good
                    className="flex items-center justify-center gap-2 py-4 bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 rounded-xl font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    <Check size={20} />
                    <span>Correct / Easy</span>
                </button>
            </div>
        </div>
    );
}
