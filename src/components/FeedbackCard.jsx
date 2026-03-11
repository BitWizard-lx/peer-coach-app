import React from 'react';
import { CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';

const FeedbackCard = ({ title = "Feedback", score, feedbackText, improvedText }) => {
    return (
        <div className="glass-panel rounded-2xl p-6 border border-white/10 mb-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="flex justify-between items-center mb-6 relative z-10">
                <h3 className="text-xl font-bold text-white flex items-center gap-3 tracking-wide">
                    <CheckCircle2 className="text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.8)]" size={24} /> {title}
                </h3>
                {score !== undefined && (
                    <div className={`px-4 py-1.5 rounded-full text-sm font-black tracking-wider ${score >= 80 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(52,211,153,0.2)]' : score >= 60 ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30 shadow-[0_0_10px_rgba(251,146,60,0.2)]' : 'bg-red-500/20 text-red-400 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]'}`}>
                        SCORE: {score}/100
                    </div>
                )}
            </div>
            
            <div className="space-y-4 relative z-10">
                {feedbackText && (
                    <div className="bg-fuchsia-500/10 rounded-xl p-5 border border-fuchsia-500/20 shadow-inner">
                        <h4 className="flex items-center gap-2 text-sm font-bold text-fuchsia-300 mb-2 tracking-wide uppercase">
                            <AlertCircle size={18} className="text-fuchsia-400" /> Analysis
                        </h4>
                        <p className="text-gray-300 text-base leading-relaxed whitespace-pre-wrap">{feedbackText}</p>
                    </div>
                )}
                
                {improvedText && (
                    <div className="bg-emerald-500/10 rounded-xl p-5 border border-emerald-500/20 shadow-inner">
                        <h4 className="flex items-center gap-2 text-sm font-bold text-emerald-300 mb-2 tracking-wide uppercase">
                            <TrendingUp size={18} className="text-emerald-400" /> Improved Version
                        </h4>
                        <p className="text-white font-medium text-lg leading-relaxed whitespace-pre-wrap">{improvedText}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FeedbackCard;
