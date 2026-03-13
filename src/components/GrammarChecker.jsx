import React, { useState } from 'react';
import { aiService } from '../services/aiService';
import FeedbackCard from './FeedbackCard';
import { Loader2, Edit3, RotateCcw } from 'lucide-react';

const GrammarChecker = () => {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const handleCheck = async () => {
        if (!text.trim()) return;
        setLoading(true);
        try {
            const data = await aiService.checkGrammar(text);
            setFeedback(data);
        } catch (error) {
            console.error("Error checking grammar", error);
            setFeedback({ explanation: "Error checking grammar. Please try again.", correctedText: "", score: 0 });
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setText('');
        setFeedback(null);
    };

    const handleNewAnalysis = () => {
        setFeedback(null);
        // Allow user to modify text and analyze again
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="glass-panel rounded-2xl p-8 border border-white/10 mb-6 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl -ml-10 -mt-10 pointer-events-none"></div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 tracking-wide relative z-10">
                    <Edit3 className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" size={28} /> Type a paragraph to check grammar
                </h2>
                <div className="relative z-10">
                    <textarea
                        className="w-full h-40 p-5 glass-input rounded-xl outline-none resize-none transition-all placeholder-gray-500 text-lg leading-relaxed shadow-inner"
                        placeholder="E.g., Yesterday I goed to the store to buying some milks."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        disabled={loading}
                    />
                    <div className="flex justify-between items-center mt-4">
                        <button
                            onClick={handleReset}
                            className="text-gray-400 hover:text-orange-400 text-sm font-medium transition-colors flex items-center gap-1"
                            disabled={loading || (!text && !feedback)}
                        >
                            <RotateCcw size={14} /> Clear All
                        </button>
                        <button
                            onClick={handleCheck}
                            disabled={loading || !text.trim()}
                            className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primaryHover disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all active:scale-95"
                        >
                            {loading && <Loader2 size={20} className="animate-spin" />}
                            {loading ? 'Analyzing...' : 'Check Grammar'}
                        </button>
                    </div>
                </div>
            </div>

            {feedback && (
                <>
                    <FeedbackCard 
                        title="Grammar Analysis"
                        score={feedback.score}
                        feedbackText={feedback.explanation}
                        improvedText={feedback.correctedText}
                    />
                    <div className="flex gap-4 justify-center mt-6">
                        <button
                            onClick={handleNewAnalysis}
                            className="px-6 py-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold rounded-lg hover:bg-emerald-500/30 transition-all"
                        >
                            Analyze Different Text
                        </button>
                        <button
                            onClick={handleCheck}
                            disabled={loading || !text.trim()}
                            className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primaryHover transition-all disabled:opacity-50"
                        >
                            Re-analyze Same Text
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default GrammarChecker;
