import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Mic, Globe, Sparkles } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-10 relative overflow-hidden vintage-photo">
            {/* Background Gradient Blob */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-900/20 rounded-full blur-3xl -z-10 animate-pulse pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6 max-w-4xl px-4"
            >
                <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface border-2 border-primary-300 text-sm font-bold text-primary-800 mb-6 shadow-sm cursor-default backdrop-blur-sm uppercase tracking-widest">
                    <Sparkles size={16} className="text-secondary-600" />
                    <span>AI-Powered Pronunciation Coach</span>
                </div>

                <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter text-primary-950 leading-[0.9] drop-shadow-sm">
                    Master any language with <br />
                    <span className="bg-gradient-to-r from-primary-800 via-secondary-700 to-primary-900 bg-clip-text text-transparent bg-300% animate-gradient">
                        Confidence
                    </span>
                </h1>

                <p className="text-xl md:text-2xl text-primary-900/80 max-w-2xl mx-auto font-medium italic">
                    Instant feedback on your pronunciation, adaptive lessons, and lifelike conversation practice.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex gap-4 relative z-10"
            >
                <Link
                    to="/learn"
                    className="group relative inline-flex items-center gap-2 px-10 py-5 bg-primary-950 text-white rounded-full font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105 shadow-2xl active:scale-95 border-b-4 border-black"
                >
                    Start Learning
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </motion.div>

            {/* Feature Grid */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-12 px-4"
            >
                <FeatureCard
                    to="/learn"
                    icon={Mic}
                    title="Voice-First"
                    description="Speak from day one. Our AI analyzes your intonation and accuracy."
                />
                <FeatureCard
                    to="/conversation"
                    icon={Globe}
                    title="Cultural Context"
                    description="Learn more than just words. Understand the culture behind the language."
                />
                <FeatureCard
                    to="/learn"
                    icon={Sparkles}
                    title="Smart Adaptation"
                    description="Lessons adapt to your speed. We scale down content when you need a quick review."
                />
            </motion.div>
        </div>
    );
}

function FeatureCard({ icon: Icon, title, description, to }) {
    const CardContent = (
        <div className="h-full p-8 rounded-3xl bg-surface/60 hover:bg-surface border-2 border-primary-300 shadow-lg hover:shadow-2xl transition-all duration-500 group text-left cursor-pointer backdrop-blur-md">
            <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-primary-300 shadow-sm">
                <Icon className="text-primary-800" size={28} />
            </div>
            <h3 className="text-2xl font-display font-bold text-primary-950 mb-3 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                {title}
                <ArrowRight size={20} className=" opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-secondary-600" />
            </h3>
            <p className="text-primary-800/70 text-sm leading-relaxed font-bold italic">{description}</p>
        </div>
    );

    return to ? <Link to={to} className="block h-full">{CardContent}</Link> : CardContent;
}
