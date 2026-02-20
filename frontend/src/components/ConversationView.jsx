import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Bot, Play, Pause, RotateCcw } from 'lucide-react';
import { cn } from '../lib/utils';
import { useSpeech } from '../hooks/useSpeech';
import { useLanguage } from '../contexts/LanguageContext';
import { LESSON_CONTENT } from '../data/lessons';
import { fetchAIResponse } from '../lib/api';

export default function ConversationView() {
    const { currentLanguage, languageDetails } = useLanguage();
    const scenarioData = LESSON_CONTENT[currentLanguage].conversation;
    const scenarioName = "At the Cafe"; // In a real app, this could be dynamic

    const [messages, setMessages] = useState([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const scrollRef = useRef(null);

    const {
        isListening,
        transcript,
        startListening,
        stopListening,
        resetTranscript,
        speak
    } = useSpeech();

    // System Prompt Generator
    const getSystemPrompt = () => {
        return `You are an AI roleplay partner for language learning.
Scenario: ${scenarioName}
User Level: Beginner
The user is practicing: ${languageDetails.name}

Rules:
- Speak ONLY in ${languageDetails.name}.
- Use simple sentences suitable for beginners.
- Stay in the given scenario.
- Ask natural follow-up questions.
- Do not translate unless the user asks.
- Keep responses short (1-3 sentences).
- Do not switch languages.`;
    };

    // Initial greeting and history setup
    useEffect(() => {
        const initialGreeting = scenarioData[0].text;

        // Reset and set initial history
        setMessages([
            { role: 'system', content: getSystemPrompt() },
            { role: 'assistant', content: initialGreeting }
        ]);

        speak(initialGreeting, currentLanguage);
    }, [currentLanguage]);

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const addMessage = (role, content) => {
        setMessages(prev => [...prev, { role, content, id: Date.now() }]);
    };

    const sendMessage = async (text) => {
        if (!text) return;

        console.log("Sending message to context-aware AI:", text);

        // 1. Add user message to state
        const updatedHistory = [...messages, { role: 'user', content: text }];
        setMessages(updatedHistory);
        resetTranscript();
        setIsProcessing(true);

        try {
            // 2. Call AI service with FULL history
            const response = await fetchAIResponse(updatedHistory, currentLanguage, scenarioName);

            // 3. Add assistant response to history
            setMessages(prev => [...prev, { role: 'assistant', content: response, id: Date.now() }]);

            // 4. Speak response
            speak(response, currentLanguage);
        } catch (error) {
            console.error("Failed to get AI response:", error);
            addMessage('assistant', "I'm sorry, I'm having trouble connecting right now.");
        } finally {
            setIsProcessing(false);
        }
    };

    // Automatically trigger send when user stops speaking
    useEffect(() => {
        if (!isListening && transcript && !isProcessing) {
            console.log("Speech finished. Sending to AI.");
            sendMessage(transcript);
        }
    }, [isListening, transcript]);

    const handleUserTurn = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening(currentLanguage);
        }
    };

    // Filter out system messages for display
    const visibleMessages = messages.filter(m => m.role !== 'system');

    return (
        <div className="max-w-3xl mx-auto h-[80vh] flex flex-col bg-surface/40 backdrop-blur-md rounded-3xl border border-primary-300/30 overflow-hidden shadow-2xl vintage-photo">
            {/* Header */}
            <div className="p-6 border-b border-primary-300/30 bg-surface/50">
                <h2 className="text-xl font-display font-bold text-primary-950">{scenarioName}</h2>
                <p className="text-sm text-primary-700/70 italic font-medium">Practice speaking naturally with AI</p>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
                <AnimatePresence initial={false}>
                    {visibleMessages.map((msg, i) => (
                        <motion.div
                            key={msg.id || i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={cn(
                                "flex items-start gap-3 max-w-[85%]",
                                msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                            )}
                        >
                            <div className={cn(
                                "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-md border border-primary-200",
                                msg.role === 'assistant' ? "bg-primary-500 text-white" : "bg-secondary-500 text-white"
                            )}>
                                {msg.role === 'assistant' ? <Bot size={18} /> : <User size={18} />}
                            </div>

                            <div className={cn(
                                "p-4 rounded-2xl text-sm md:text-base leading-relaxed break-words",
                                msg.role === 'assistant'
                                    ? "bg-white/80 border border-primary-200 text-primary-950 rounded-tl-sm"
                                    : "bg-primary-900 text-primary-50 rounded-tr-sm shadow-md"
                            )}>
                                {msg.content}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isProcessing && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-primary-400 text-sm ml-12 italic">
                        <span className="animate-pulse">AI is thinking...</span>
                    </motion.div>
                )}
            </div>

            {/* Controls */}
            <div className="p-6 border-t border-primary-300/30 bg-surface/50">
                <div className="flex items-center gap-4">
                    <div className="flex-1 h-14 bg-white/50 rounded-xl px-4 flex items-center border border-primary-200/50 shadow-inner">
                        {isListening ? (
                            <span className="text-primary-900 font-medium animate-pulse">"{transcript || "Listening..."}"</span>
                        ) : (
                            <span className="text-primary-400 text-sm italic">Press microphone to speak...</span>
                        )}
                    </div>

                    <button
                        onClick={handleUserTurn}
                        className={cn(
                            "w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg",
                            isListening
                                ? "bg-red-700/80 hover:bg-red-800 text-white animate-pulse"
                                : "bg-primary-800 hover:bg-primary-700 text-white hover:scale-105 active:scale-95"
                        )}
                    >
                        {isListening ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                    </button>
                </div>
            </div>
        </div>
    );
}
