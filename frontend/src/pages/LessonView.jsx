import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2, Info, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import VoiceControls from '../components/VoiceControls';
import { cn } from '../lib/utils';
import { useSpeech } from '../hooks/useSpeech';
import { calculateScore, getDiff } from '../logic/pronunciation';
import { getScaledContent } from '../logic/scaleDown';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { LESSON_CONTENT } from '../data/lessons';

export default function LessonView() {
    const { currentLanguage, languageDetails } = useLanguage();
    const { addScore } = useProgress();
    const {
        isListening,
        transcript,
        startListening,
        stopListening,
        speak,
        isSpeaking
    } = useSpeech();

    const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
    const [feedback, setFeedback] = useState(null); // null, 'analyzing', 'result'
    const [showHelpers, setShowHelpers] = useState(false);
    const [isScaled, setIsScaled] = useState(false);

    // Get sentences for current language
    const currentLessonData = LESSON_CONTENT[currentLanguage];
    const sentences = currentLessonData.sentences;

    // Reset index on language change
    useEffect(() => {
        setCurrentSentenceIndex(0);
        setFeedback(null);
    }, [currentLanguage]);

    // Derived state for lesson content
    const activeSentence = sentences[currentSentenceIndex];
    const activeLesson = getScaledContent(activeSentence, isScaled);

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            setFeedback(null);
            startListening(currentLanguage);
        }
    };

    const handleNext = () => {
        setCurrentSentenceIndex((prev) => (prev + 1) % sentences.length);
        setFeedback(null);
    };

    // When listening stops, if there is a transcript, show feedback
    useEffect(() => {
        if (!isListening && transcript.length > 0) {
            // Calculate score against Native Script (e.g., "ദയവായി")
            const scoreNative = calculateScore(transcript, activeLesson.targetText);

            // Calculate score against Latin Pronunciation/Transliteration (e.g., "dayavayi")
            const scoreLatin = calculateScore(transcript, activeLesson.pronunciation);

            // Use the better match
            const useLatin = scoreLatin > scoreNative;
            const finalScore = useLatin ? scoreLatin : scoreNative;
            const targetForDiff = useLatin ? activeLesson.pronunciation : activeLesson.targetText;

            const diff = getDiff(transcript, targetForDiff);

            setFeedback({
                accuracy: finalScore,
                transcript: transcript,
                diff: diff,
                matchedAgainst: useLatin ? 'pronunciation' : 'native'
            });

            // Add score to progress
            addScore(activeLesson.id, finalScore);
        }
    }, [isListening, transcript, activeLesson.targetText, activeLesson.pronunciation]);

    const handlePlayReference = () => {
        speak(activeLesson.targetText, currentLanguage);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 text-primary-700 hover:text-primary-950 transition-colors font-bold uppercase tracking-wider text-sm">
                    <ArrowLeft size={18} />
                    <span>Back to Home</span>
                </Link>
                <div className="flex items-center gap-4">
                    {/* ScaleDown Toggle */}
                    <button
                        onClick={() => setIsScaled(!isScaled)}
                        className={cn(
                            "px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all",
                            isScaled
                                ? "bg-secondary-600 border-secondary-500 text-white shadow-lg shadow-secondary-500/20"
                                : "bg-transparent border-primary-800 text-primary-300 hover:border-primary-500 hover:text-white"
                        )}
                    >
                        {isScaled ? "ScaleDown ON" : "ScaleDown OFF"}
                    </button>

                    <div className="flex items-center gap-2">
                        <span className="text-2xl" title={languageDetails.name}>{languageDetails.flag}</span>
                        <span className="text-sm font-bold text-primary-800 uppercase tracking-tighter">
                            Sentence {currentSentenceIndex + 1}/{sentences.length}
                        </span>
                        <div className="w-32 h-2.5 bg-primary-200 rounded-full overflow-hidden border border-primary-300/50 shadow-inner">
                            <div
                                className="h-full bg-gradient-to-r from-primary-600 to-secondary-500 rounded-full transition-all duration-500"
                                style={{ width: `${((currentSentenceIndex + 1) / sentences.length) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Card */}
            <main className="relative z-10">
                <div className="bg-surface/60 backdrop-blur-xl border border-primary-300/40 rounded-3xl p-8 md:p-12 shadow-xl text-center space-y-12 transition-all duration-500 relative overflow-hidden vintage-photo">
                    {/* Decorative blobs */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-primary-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary-400/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

                    {/* Text Display */}
                    <div className="space-y-6 relative">
                        <motion.h2
                            key={activeLesson.targetText}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-display font-bold text-primary-950 tracking-tight"
                        >
                            {activeLesson.targetText}
                        </motion.h2>

                        <div className="flex flex-col items-center gap-2">
                            <span className="text-xs uppercase tracking-[0.3em] text-primary-700/60 font-black mb-1">Pronunciation</span>
                            <p className="text-2xl text-secondary-800 font-display font-bold italic border-b-2 border-primary-300/50 pb-1 inline-block px-6">
                                {activeLesson.pronunciation}
                            </p>
                            <p className="text-xl text-primary-800/80 font-medium italic">
                                "{activeLesson.translation}"
                            </p>
                        </div>

                        <div className="flex justify-center gap-4">
                            <button
                                onClick={handlePlayReference}
                                className="inline-flex items-center gap-2 px-8 py-3 bg-primary-900/10 text-primary-900 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-primary-900/20 transition-all border border-primary-300 shadow-sm active:scale-95"
                            >
                                <Volume2 size={18} />
                                <span>Listen</span>
                            </button>

                            <button
                                onClick={handleNext}
                                className="inline-flex items-center gap-2 px-8 py-3 bg-secondary-600/10 text-secondary-700 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-secondary-600/20 transition-all border border-secondary-300 shadow-sm active:scale-95"
                            >
                                <span>Next</span>
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Live Transcript (Preview while listening) */}
                    <div className="min-h-[2.5rem] text-primary-900/70 font-display font-bold text-lg h-10 relative">
                        {isListening && transcript ? <span className="animate-pulse">"{transcript}"</span> : ""}
                    </div>

                    {/* Voice Interaction Area */}
                    <div className="pt-8 border-t border-primary-800/30 relative">
                        <AnimatePresence mode="wait">
                            {feedback ? (
                                <FeedbackView
                                    key="feedback"
                                    data={feedback}
                                    onTryAgain={() => setFeedback(null)}
                                />
                            ) : (
                                <VoiceControls
                                    key="controls"
                                    isListening={isListening}
                                    onToggleListening={toggleListening}
                                />
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
}

function FeedbackView({ data, onTryAgain }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-8"
        >
            <div className="flex justify-center items-center gap-4">
                <div className={cn(
                    "w-36 h-36 rounded-full flex items-center justify-center text-4xl font-display font-bold border-4 shadow-xl transition-colors duration-500 bg-white/50",
                    data.accuracy >= 80 ? "border-green-600 text-green-700" : "border-amber-600 text-amber-700"
                )}>
                    {data.accuracy}%
                </div>
            </div>

            <div className="text-center space-y-4">
                <h3 className="text-2xl font-display font-bold text-primary-950 uppercase tracking-widest">
                    {data.accuracy >= 80 ? "Excellent!" : "Keep practicing!"}
                </h3>

                {data.diff ? (
                    <div className="flex flex-wrap justify-center gap-2 p-4 bg-black/20 rounded-xl border border-primary-800/50 shadow-inner">
                        {data.diff.map((item, index) => (
                            <span
                                key={index}
                                className={cn(
                                    "px-3 py-1.5 rounded-lg text-xl font-bold font-display transition-colors shadow-sm",
                                    item.status === 'correct'
                                        ? "bg-green-100 text-green-800 border border-green-200"
                                        : "bg-red-100 text-red-800 border border-red-200 line-through decoration-red-600 decoration-2"
                                )}>
                                {item.word}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-primary-800 font-medium italic text-lg">
                        You said: <span className="text-primary-950 not-italic font-bold">"{data.transcript}"</span>
                    </p>
                )}
            </div>

            <button
                onClick={onTryAgain}
                className="px-10 py-4 bg-primary-900 hover:bg-primary-950 text-white rounded-xl font-bold uppercase tracking-widest transition-all shadow-xl active:scale-95 border-b-4 border-primary-950"
            >
                Try Again
            </button>
        </motion.div>
    )
}
