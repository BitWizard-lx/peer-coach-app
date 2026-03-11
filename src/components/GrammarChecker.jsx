import React, { useState } from 'react';
import { aiService } from '../services/aiService';
import FeedbackCard from './FeedbackCard';
import { Loader2, Edit3 } from 'lucide-react';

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
                    />
                    <div className="flex justify-end mt-4">
                        <button
                            onClick={handleCheck}
                            disabled={loading || !text.trim()}
                            className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primaryHover disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all active:scale-95"
                        >
                            {loading && <Loader2 size={20} className="animate-spin" />}
                            {loading ? 'Analyzing...' : 'Check Grammar'}
                        </button>
                    </div>
                </div>
            </div>

            {feedback && (
                <FeedbackCard 
                    title="Grammar Analysis"
                    score={feedback.score}
                    feedbackText={feedback.explanation}
                    improvedText={feedback.correctedText}
                />
            )}
        </div>
    );
};

export default GrammarChecker;
