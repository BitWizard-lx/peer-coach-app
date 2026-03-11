import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, CheckCircle, Bot } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-background to-background"></div>
                <div className="relative max-w-7xl mx-auto text-center z-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        Master English & Ace Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-fuchsia-500 drop-shadow-[0_0_10px_rgba(99,102,241,0.8)] animate-pulse-slow">Interviews</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-indigo-200 mb-12 max-w-3xl mx-auto font-light">
                        Your AI-powered personal coach for speaking confidence, grammar perfection, and placement preparation.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/register" className="px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primaryHover transition-all shadow-[0_0_20px_rgba(99,102,241,0.6)] hover:shadow-[0_0_30px_rgba(99,102,241,0.8)] scale-100 hover:scale-105 active:scale-95 duration-200">Get Started Free</Link>
                        <Link to="/login" className="px-8 py-4 glass-panel text-white font-bold rounded-full hover:bg-white/10 transition-all border border-white/20 hover:border-white/40">Login to Account</Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 px-4 relative z-10 border-t border-white/5 bg-black/20 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto border-t border-white/10 pt-20">
                    <h2 className="text-4xl font-bold text-center text-white mb-16 neon-text tracking-wide">How it works</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard 
                            icon={<Mic className="text-white w-8 h-8 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />}
                            title="Speech Practice"
                            desc="Practice speaking with real-time transcription and AI analysis of your fluency and grammar."
                            color="bg-purple-600/80 shadow-[0_0_15px_rgba(147,51,234,0.5)] border border-purple-400/30"
                        />
                        <FeatureCard 
                            icon={<CheckCircle className="text-white w-8 h-8 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />}
                            title="Grammar Correction"
                            desc="Type sentences and let our strict AI grammar checker fix your mistakes instantly."
                            color="bg-emerald-600/80 shadow-[0_0_15px_rgba(16,185,129,0.5)] border border-emerald-400/30"
                        />
                        <FeatureCard 
                            icon={<Bot className="text-white w-8 h-8 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />}
                            title="AI Communication Coach"
                            desc="Ask our AI bot any questions related to placement interviews, feedback, or English grammar."
                            color="bg-primary/80 shadow-[0_0_15px_rgba(99,102,241,0.5)] border border-primary/50"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc, color }) => (
    <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(99,102,241,0.15)] group">
        <div className={`${color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
            {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h3>
        <p className="text-gray-300 leading-relaxed font-light">{desc}</p>
    </div>
);

export default Home;
