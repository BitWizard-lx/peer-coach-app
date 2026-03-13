import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import { aiService } from '../services/aiService';
import { AuthContext } from '../context/AuthContext';
import FeedbackCard from './FeedbackCard';
import { Mic, MicOff, Loader2, PlayCircle } from 'lucide-react';

const SpeechPractice = () => {
    const { text, isListening, supported, error, startListening, stopListening, setText } = useSpeechRecognition();
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const navigate = useNavigate();
    const { logout } = useContext(AuthContext);

    const handleAnalyze = async () => {
        if (!text.trim()) return;
        setLoading(true);
        try {
            const data = await aiService.checkGrammar(text);
            setFeedback(data);
        } catch (error) {
            console.error("analyze error:", error.response?.data || error.message || error);
            // if unauthorized, log out and redirect
            if (error.response?.status === 401) {
                logout();
                navigate('/login');
                return;
            }
            let message = "Error analyzing speech.";
            if (error.response?.data?.message) message = error.response.data.message;
            else if (error.message) message = error.message;
            setFeedback({ explanation: message + " Try again.", correctedText: "", score: 0 });
        } finally {
            setLoading(false);
        }
    };

    if (!supported) {
        return <div className="p-4 bg-red-50 text-red-600 rounded-lg">Speech Recognition is not supported in your browser. Please use Chrome.</div>;
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div className="glass-panel rounded-2xl p-8 border border-white/10 mb-8 text-center relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <h2 className="text-2xl font-bold text-white mb-3 flex items-center justify-center gap-3 tracking-tight">
                    <PlayCircle className="text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.8)]" size={28} /> Speech Pronunciation & Grammar Practice
                </h2>
                <p className="text-gray-300 font-light mb-8">Click the microphone and start speaking in English. We will transcribe and analyze it.</p>

                {error && (
                    <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-left text-sm text-red-200">
                        {error}
                        <div className="mt-1 text-xs text-red-200/80">
                            Tip: Use Chrome desktop and allow mic permission for <span className="font-semibold">localhost</span>.
                        </div>
                    </div>
                )}
                
                <div className="flex justify-center mb-8 relative">
                    {isListening && <div className="absolute inset-0 m-auto w-24 h-24 bg-red-500/20 rounded-full animate-ping"></div>}
                    <button
                        onClick={isListening ? stopListening : startListening}
                        className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 relative z-10 border-4 border-background ${isListening ? 'bg-red-500 text-white shadow-[0_0_30px_rgba(239,68,68,0.8)] scale-110' : 'bg-primary text-white hover:bg-primaryHover shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:shadow-[0_0_30px_rgba(99,102,241,0.8)] hover:scale-105'}`}
                    >
                        {isListening ? <MicOff size={40} className="animate-pulse" /> : <Mic size={40} />}
                    </button>
                </div>
                
                {isListening && <p className="text-sm tracking-widest text-red-500 font-bold animate-pulse mb-6 drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]">RECORDING...</p>}

                <textarea
                    className="w-full h-40 p-5 glass-input rounded-xl outline-none resize-none transition-all placeholder-gray-500 text-lg leading-relaxed shadow-inner"
                    placeholder="Your speech transcript will appear here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <div className="mt-6 flex justify-between items-center px-1">
                    <button 
                        onClick={() => setText('')} 
                        className="text-gray-400 hover:text-red-400 text-sm font-medium transition-colors"
                        disabled={loading || isListening}
                    >
                        Clear Text
                    </button>
                    <button
                        onClick={handleAnalyze}
                        disabled={loading || !text.trim() || isListening}
                        className="px-8 py-3 bg-secondary text-white font-bold rounded-xl hover:bg-emerald-400 disabled:opacity-50 flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] transition-all transform active:scale-95"
                    >
                        {loading && <Loader2 size={18} className="animate-spin" />}
                        {loading ? 'Analyzing...' : 'Analyze Speech'}
                    </button>
                </div>
            </div>

            {feedback && (
                <FeedbackCard 
                    title="Speech Grammar Analysis"
                    score={feedback.score}
                    feedbackText={feedback.explanation}
                    improvedText={feedback.correctedText}
                />
            )}
        </div>
    );
};

export default SpeechPractice;
