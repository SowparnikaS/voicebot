import React from 'react';
import { motion } from 'framer-motion';
import { Globe, X } from 'lucide-react';

export default function CulturalNote({ title, content, onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-8 right-8 z-50 max-w-sm w-full"
        >
            <div className="bg-slate-800/90 backdrop-blur-md border border-indigo-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                {/* Background Accent */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

                <div className="flex justify-between items-start mb-3 relative z-10">
                    <div className="flex items-center gap-2 text-indigo-400">
                        <Globe size={18} />
                        <span className="text-xs font-bold uppercase tracking-wider">Cultural Context</span>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X size={18} />
                    </button>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 relative z-10">{title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed relative z-10">
                    {content}
                </p>
            </div>
        </motion.div>
    );
}
