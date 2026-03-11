import React from 'react';
import SpeechPractice from '../components/SpeechPractice';

const Practice = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12 flex-1 w-full relative z-10">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Speech <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-fuchsia-400">Practice Module</span></h1>
                <p className="text-gray-400">Improve your spoken English with real-time AI feedback.</p>
            </div>
            <SpeechPractice />
        </div>
    );
};

export default Practice;
