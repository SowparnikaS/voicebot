import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, RefreshCw, Play } from 'lucide-react';
import { cn } from '../lib/utils';

export default function VoiceControls({ isListening, onToggleListening, onReplay }) {
    // Simulated volume levels for the visualizer
    const [levels, setLevels] = useState(Array(15).fill(20));

    useEffect(() => {
        if (!isListening) {
            setLevels(Array(15).fill(20));
            return;
        }

        const interval = setInterval(() => {
            // Randomize levels to simulate voice activity
            setLevels(levels.map(() => Math.random() * 80 + 20));
        }, 100);

        return () => clearInterval(interval);
    }, [isListening]);

    return (
        <div className="flex flex-col items-center gap-8">
            {/* Visualizer */}
            {/* <div className="h-24 flex items-end justify-center gap-1.5 w-full max-w-xs">
                {levels.map((height, i) => (
                    <motion.div
                        key={i}
                        className="w-2 rounded-full bg-gradient-to-t from-primary-600 to-secondary-400"
                        animate={{ height: isListening ? `${height}%` : '20%' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                ))}
            </div> */}

            {/* Controls */}
            <div className="flex flex-col items-center gap-6">
                <div className="relative">
                    {/* Ripple Animation */}
                    {isListening && (
                        <>
                            <motion.div
                                initial={{ scale: 1, opacity: 0.5 }}
                                animate={{ scale: 2, opacity: 0 }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="absolute inset-0 bg-primary-500/30 rounded-full"
                            />
                            <motion.div
                                initial={{ scale: 1, opacity: 0.5 }}
                                animate={{ scale: 1.5, opacity: 0 }}
                                transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
                                className="absolute inset-0 bg-secondary-500/30 rounded-full"
                            />
                        </>
                    )}

                    <button
                        onClick={onToggleListening}
                        className={cn(
                            "relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl",
                            isListening
                                ? "bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-primary-500/30 scale-110"
                                : "bg-surface border border-primary-700/50 text-primary-300 hover:text-white hover:border-primary-500 hover:shadow-primary-500/20"
                        )}
                    >
                        {isListening ? <Mic size={32} /> : <MicOff size={32} />}
                    </button>
                </div>

                <div className="h-12 flex items-end gap-1 px-4 py-2 bg-black/20 border border-primary-800/30 rounded-xl backdrop-blur-sm min-w-[200px] justify-center shadow-inner">
                    {isListening ? (
                        Array.from({ length: 12 }).map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ height: [10, Math.random() * 30 + 10, 10] }}
                                transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                                className="w-2 bg-gradient-to-t from-primary-500 to-secondary-400 rounded-full"
                            />
                        ))
                    ) : (
                        <span className="text-sm font-medium text-primary-400/60 pb-1">Tap microphone to speak</span>
                    )}
                </div>
            </div>
        </div>
    );
}
