import { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const useSpeech = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [error, setError] = useState(null);

    const recognitionRef = useRef(null);
    const synthesisRef = useRef(window.speechSynthesis);

    const { currentLanguage } = useLanguage();

    // Map internal language codes to SpeechRecognition codes
    const languageMap = {
        'it-IT': 'it-IT',
        'es-ES': 'es-ES',
        'fr-FR': 'fr-FR',
        'bn-IN': 'bn-IN',
        'hi-IN': 'hi-IN',
        'ml-IN': 'ml-IN',
        'ta-IN': 'ta-IN',
        'kn-IN': 'kn-IN' // Kannada
    };

    // Initialize and Re-initialize Speech Recognition when language changes
    useEffect(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setError('Speech Recognition is not supported in this browser.');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;

        // Dynamic language setting from context
        const langCode = languageMap[currentLanguage] || 'en-US';
        recognition.lang = langCode;

        console.log("Initializing SpeechRecognition with language:", langCode);

        recognition.onstart = () => {
            console.log("Speech started");
            setIsListening(true);
            setError(null);
        };

        recognition.onend = () => {
            console.log("Speech ended");
            setIsListening(false);
        };

        recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                const result = event.results[i];
                const transcriptPart = result[0].transcript;

                if (result.isFinal) {
                    finalTranscript += transcriptPart;
                    console.log("Final transcript segment:", transcriptPart);
                } else {
                    interimTranscript += transcriptPart;
                }
            }

            const currentText = finalTranscript || interimTranscript;
            if (currentText) {
                console.log("Updating transcript state:", currentText);
                setTranscript(currentText);
            }
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            if (event.error === 'no-speech') {
                return;
            }
            setError(event.error);
            setIsListening(false);
        };

        recognitionRef.current = recognition;

        // Cleanup: Stop recognition when component unmounts or language changes
        return () => {
            if (recognitionRef.current) {
                console.log("Stopping previous recognition instance...");
                recognitionRef.current.stop();
            }
        };
    }, [currentLanguage]); // Re-run effect when currentLanguage changes

    const startListening = useCallback(() => {
        setError(null);
        setTranscript('');

        if (recognitionRef.current) {
            try {
                // Ensure we log the language before starting
                console.log("Recognition language:", recognitionRef.current.lang);

                // Stop first if already running (belt and suspenders)
                // recognitionRef.current.stop(); 
                // In this design, we rely on the effect to have fresh instance, 
                // but checking status would be ideal. 
                // Simple start is usually okay if we track state, but let's be safe.

                recognitionRef.current.start();
            } catch (e) {
                console.error("Error starting recognition", e);
                // If it fails (e.g. already started), we might want to ignore or handle
            }
        }
    }, []);

    const stopListening = useCallback(() => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
    }, []);

    const speak = useCallback((text, lang = 'en-US', rate = 1.0) => {
        if (!synthesisRef.current) return;

        synthesisRef.current.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        // Use the mapped language or fallback
        const speechLang = languageMap[lang] || lang || 'en-US';
        utterance.lang = speechLang;
        utterance.rate = rate;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = (e) => {
            console.error("TTS Error", e);
            setIsSpeaking(false);
        };

        synthesisRef.current.speak(utterance);
    }, []);

    const cancelSpeech = useCallback(() => {
        if (synthesisRef.current) synthesisRef.current.cancel();
    }, []);

    return {
        isListening,
        transcript,
        isSpeaking,
        error,
        startListening,
        stopListening,
        resetTranscript: () => setTranscript(''),
        speak,
        cancelSpeech
    };
};
