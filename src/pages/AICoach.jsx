import React from 'react';
import ChatBot from '../components/ChatBot';

const AICoach = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full flex flex-col relative z-10">
            <div className="text-center mb-6">
                <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Speak to your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary text-shadow">AI Coach</span></h1>
                <p className="text-gray-400">Ask any questions about English grammar, communication, or interview tips.</p>
            </div>
            <div className="flex-1 flex justify-center items-start">
                <ChatBot />
            </div>
        </div>
    );
};

export default AICoach;
