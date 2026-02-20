import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart, Calendar, Trophy } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ProgressView() {
    const { progress } = useProgress();

    // Calculate derived stats
    const totalLessons = 12; // This could be dynamic based on LESSON_CONTENT length
    const completedCount = progress.completedLessons.length;
    const streak = progress.streakCount;
    const vocabMastered = progress.vocabLearned;

    // Calculate average accuracy
    const averageAccuracy = useMemo(() => {
        if (progress.pronunciationScores.length === 0) return 0;
        const total = progress.pronunciationScores.reduce((sum, item) => sum + item.score, 0);
        return Math.round(total / progress.pronunciationScores.length);
    }, [progress.pronunciationScores]);

    // Prepare chart data: Last 10 sessions
    const chartData = useMemo(() => {
        return progress.pronunciationScores
            .slice(-10)
            .map((item, index) => ({
                name: `L${item.lessonId}`, // Or index + 1
                score: item.score
            }));
    }, [progress.pronunciationScores]);

    // Milestone calculations
    const miles_vocab = Math.min(progress.vocabLearned / 50, 1);
    const miles_dialogue = Math.min(progress.completedDialogues / 5, 1);

    // Perfect pronunciation: % of scores >= 95
    const perfectCount = progress.pronunciationScores.filter(s => s.score >= 95).length;
    const miles_perfect = progress.pronunciationScores.length > 0
        ? Math.min(perfectCount / 5, 1) // Goal: 5 perfect scores
        : 0;

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={Trophy} label="Lessons Completed" value={`${completedCount}/${totalLessons}`} color="text-primary-700" bg="bg-primary-500/10" />
                <StatCard icon={TrendingUp} label="Avg Accuracy" value={`${averageAccuracy}%`} color="text-secondary-600" bg="bg-secondary-500/10" />
                <StatCard icon={Calendar} label="Day Streak" value={`${streak} Days`} color="text-primary-800" bg="bg-primary-500/10" />
                <StatCard icon={BarChart} label="Vocab Mastered" value={`${vocabMastered} Words`} color="text-accent-600" bg="bg-accent-500/10" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Accuracy Chart */}
                <div className="lg:col-span-2 bg-surface border border-primary-300/50 rounded-3xl p-8 shadow-sm">
                    <h3 className="text-xl font-display font-bold text-primary-950 mb-6 flex items-center gap-2">
                        <TrendingUp className="text-primary-600" size={20} />
                        Pronunciation Improvement
                    </h3>

                    <div className="h-64 w-full">
                        {chartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#dbc2a4" vertical={false} />
                                    <XAxis dataKey="name" stroke="#6f4f36" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#6f4f36" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} domain={[0, 100]} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fdfaf6', borderColor: '#dfc4a1', color: '#1a110c' }}
                                        itemStyle={{ color: '#1a110c' }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="score"
                                        stroke="#a8794d"
                                        strokeWidth={3}
                                        dot={{ fill: '#8b5a2b', strokeWidth: 2, r: 4 }}
                                        activeDot={{ r: 6, fill: '#3b2a1e' }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-slate-500">
                                No practice data yet. Complete a lesson to see your progress!
                            </div>
                        )}
                    </div>
                </div>

                {/* Achievement / Next Goals */}
                <div className="bg-surface border border-primary-300/50 rounded-3xl p-8 shadow-sm">
                    <h3 className="text-xl font-display font-bold text-primary-950 mb-6 uppercase tracking-wider">Next Milestones</h3>
                    <div className="space-y-4">
                        <Milestone title="Vocabulary Master" desc="Learn 50 words" progress={miles_vocab} target="50" current={progress.vocabLearned} />
                        <Milestone title="Conversation Starter" desc="Complete 5 dialogues" progress={miles_dialogue} target="5" current={progress.completedDialogues} />
                        <Milestone title="Pronunciation Pro" desc="5 Perfect Scores (95%+)" progress={miles_perfect} target="5" current={perfectCount} />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, color, bg }) {
    return (
        <div className="bg-surface border border-primary-300/50 rounded-2xl p-6 flex items-center gap-4 shadow-sm hover:translate-y-[-2px] transition-transform">
            <div className={`p-3 rounded-xl ${bg} ${color}`}>
                <Icon size={24} />
            </div>
            <div>
                <p className="text-primary-700/70 text-sm font-medium uppercase tracking-tighter">{label}</p>
                <p className="text-2xl font-display font-bold text-primary-950">{value}</p>
            </div>
        </div>
    )
}

function Milestone({ title, desc, progress, target, current }) {
    return (
        <div className="p-4 bg-primary-100/50 rounded-xl border border-primary-300/30">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h4 className="font-display font-bold text-primary-900">{title}</h4>
                    <p className="text-xs text-primary-700/60 font-medium italic">{desc}</p>
                </div>
                <span className="text-xs font-bold text-primary-800">{Math.round(progress * 100)}%</span>
            </div>
            <div className="w-full h-2 bg-primary-200/50 rounded-full overflow-hidden mb-1">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress * 100}%` }}
                    className="h-full bg-primary-600 rounded-full"
                />
            </div>
            <p className="text-[10px] text-right text-primary-700/50 font-bold">{current} / {target}</p>
        </div>
    )
}
