import React from 'react';
import { motion } from 'framer-motion';
import { Check, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../data/lessons';
import { cn } from '../lib/utils';

export default function Settings() {
    const { currentLanguage, setLanguage } = useLanguage();

    return (
        <div className="max-w-2xl mx-auto space-y-8 h-[80vh] vintage-photo">
            <header className="space-y-2">
                <h1 className="text-4xl font-display font-bold text-primary-950 uppercase tracking-tight">Settings</h1>
                <p className="text-primary-800 font-medium italic">Customize your learning experience.</p>
            </header>

            <section className="space-y-4">
                <h2 className="text-xl font-display font-bold text-primary-900 flex items-center gap-2 uppercase tracking-wider">
                    <Globe size={20} className="text-primary-700" />
                    Target Language
                </h2>

                <div className="relative group">
                    <select
                        value={currentLanguage}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full bg-white/80 backdrop-blur-sm border-2 border-primary-300 text-primary-950 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none cursor-pointer text-lg font-bold shadow-sm hover:border-primary-400 transition-all"
                    >
                        {SUPPORTED_LANGUAGES.map((group) => (
                            <optgroup key={group.category} label={group.category} className="bg-white text-primary-900 font-bold uppercase text-xs tracking-widest">
                                {group.languages.map((lang) => (
                                    <option key={lang.code} value={lang.code} className="bg-white text-primary-950 py-2 font-medium">
                                        {lang.flag} {lang.name}
                                    </option>
                                ))}
                            </optgroup>
                        ))}
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-primary-700">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="opacity-60"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                </div>
            </section>

            {/* Placeholder for future settings */}
            <section className="opacity-40 grayscale group hover:grayscale-0 transition-all">
                <h2 className="text-xl font-display font-bold text-primary-800 mb-4 uppercase tracking-wider">Daily Goal (Coming Soon)</h2>
                <div className="p-8 rounded-2xl bg-primary-100/30 border-2 border-dashed border-primary-300 text-center">
                    <p className="text-primary-700 font-bold italic">Advanced settings will be available in the next update.</p>
                </div>
            </section>
        </div>
    );
}
