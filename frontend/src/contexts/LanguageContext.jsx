import React, { createContext, useContext, useState, useEffect } from 'react';
import { SUPPORTED_LANGUAGES } from '../data/lessons';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    // Default to Italian if no preference is saved
    const [currentLanguage, setCurrentLanguage] = useState(() => {
        const saved = localStorage.getItem('userLanguage');
        return saved || 'it-IT';
    });

    useEffect(() => {
        localStorage.setItem('userLanguage', currentLanguage);
    }, [currentLanguage]);

    const value = {
        currentLanguage,
        setLanguage: setCurrentLanguage,
        languageDetails: SUPPORTED_LANGUAGES.flatMap(group => group.languages).find(l => l.code === currentLanguage)
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
