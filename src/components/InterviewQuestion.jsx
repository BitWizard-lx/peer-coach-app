import React, { useState } from 'react';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import { aiService } from '../services/aiService';
import FeedbackCard from './FeedbackCard';
import { Mic, MicOff, Send, Loader2, Briefcase } from 'lucide-react';

const InterviewQuestion = ({ question = "Tell me about yourself." }) => {
    const { text, isListening, startListening, stopListening, setText } = useSpeechRecognition();
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const handleSubmit = async () => {
        if (!text.trim()) return;
        setLoading(true);
        try {
            const data = await aiService.evaluateInterview(question, text);
            setFeedback(data);
        } catch (error) {
            console.error(error);
            setFeedback({ feedback: "Error evaluating answer.", improvedAnswer: "", rating: 0 });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="glass-panel rounded-2xl p-8 border border-white/10 mb-8 transition-all hover:shadow-[0_10px_40px_rgba(99,102,241,0.2)] group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                <div className="bg-primary/10 border border-primary/30 rounded-xl p-6 mb-8 shadow-inner backdrop-blur-sm relative z-10">
                    <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2 mb-3 neon-text">
                        <Briefcase size={18} className="drop-shadow-[0_0_5px_rgba(99,102,241,0.8)]" /> Interview Question
                    </h3>
                    <p className="text-2xl font-semibold text-white tracking-tight leading-relaxed">{question}</p>
                </div>

                <div className="mb-6 relative z-10">
                    <label className="block text-sm font-bold text-gray-300 mb-3 tracking-wide">Your Answer:</label>
                    <div className="relative">
                        <textarea
                            className="w-full h-48 p-5 pb-14 glass-input rounded-xl outline-none resize-none transition-all placeholder-gray-500 text-lg leading-relaxed"
                            placeholder="Type your answer or use the microphone to speak..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <button
                            onClick={isListening ? stopListening : startListening}
                            className={`absolute bottom-4 right-4 p-3 rounded-xl transition-all flex items-center gap-2 text-sm font-bold ${isListening ? 'bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.6)] animate-pulse' : 'bg-white/10 text-white hover:bg-white/20 border border-white/10 hover:border-white/30 backdrop-blur-md'}`}
                        >
                            {isListening ? (
                                <><MicOff size={18} /> Stop</>
                            ) : (
                                <><Mic size={18} /> Speak</>
                            )}
                        </button>
                    </div>
                </div>

                <div className="flex justify-end relative z-10">
                    <button
                        onClick={handleSubmit}
                        disabled={loading || !text.trim()}
                        className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primaryHover disabled:opacity-50 flex items-center gap-3 shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all active:scale-95"
                    >
                        {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} className="translate-x-0.5" />}
                        {loading ? 'Evaluating...' : 'Submit Answer'}
                    </button>
                </div>
            </div>

            {feedback && (
                <FeedbackCard 
                    title="Interview Evaluation"
                    score={feedback.rating ? feedback.rating * 10 : 0}
                    feedbackText={feedback.feedback}
                    improvedText={feedback.improvedAnswer}
                />
            )}
        </div>
    );
};

export default InterviewQuestion;
