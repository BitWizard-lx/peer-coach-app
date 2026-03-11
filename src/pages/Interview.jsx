import React, { useState } from 'react';
import InterviewQuestion from '../components/InterviewQuestion';

const interviewQuestions = [
    "Tell me about yourself.",
    "Why should we hire you?",
    "What are your greatest strengths and weaknesses?",
    "Describe a challenging project you worked on and how you handled it."
];

const Interview = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 flex-1 w-full relative z-10">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Placement <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-fuchsia-400">Interview Prep</span></h1>
                <p className="text-lg text-gray-400">Practice common questions to boost your confidence.</p>
            </div>
            
            <div className="flex justify-center gap-3 mb-12 flex-wrap">
                {interviewQuestions.map((q, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${currentIndex === idx ? 'bg-primary text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] scale-105' : 'glass-panel text-gray-400 hover:text-white hover:border-primary/50'}`}
                    >
                        Question {idx + 1}
                    </button>
                ))}
            </div>

            <InterviewQuestion key={currentIndex} question={interviewQuestions[currentIndex]} />
        </div>
    );
};

export default Interview;
