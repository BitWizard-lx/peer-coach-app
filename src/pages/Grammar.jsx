import React from 'react';
import GrammarChecker from '../components/GrammarChecker';

const Grammar = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12 flex-1 w-full relative z-10">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Grammar <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-primary">Perfection</span></h1>
                <p className="text-gray-400">Make sure your written sentences are flawless.</p>
            </div>
            <GrammarChecker />
        </div>
    );
};

export default Grammar;
