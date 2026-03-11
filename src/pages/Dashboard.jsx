import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mic, Briefcase, TrendingUp } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchHistory = async () => {
            try {
                const { data } = await api.get('/practice');
                setHistory(data);
            } catch (error) {
                console.error("Failed to load history", error);
            }
        };

        fetchHistory();
    }, [user, navigate]);

    if (!user) return null;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 flex-1 w-full relative z-10">
            <h1 className="text-4xl font-extrabold text-white mb-10 tracking-tight drop-shadow-md">Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-fuchsia-400">{user.name}</span>!</h1>
            
            <div className="grid md:grid-cols-4 gap-6 mb-12">
                <DashboardCard title="Speech Practice" icon={<Mic />} link="/practice" color="text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/10 shadow-[0_0_15px_rgba(232,121,249,0.15)]" />
                <DashboardCard title="Grammar Review" icon={<BookOpen />} link="/grammar" color="text-emerald-400 border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_15px_rgba(52,211,153,0.15)]" />
                <DashboardCard title="Interview Prep" icon={<Briefcase />} link="/interview" color="text-orange-400 border-orange-500/30 bg-orange-500/10 shadow-[0_0_15px_rgba(251,146,60,0.15)]" />
                <DashboardCard title="AI Coach" icon={<TrendingUp />} link="/aicoach" color="text-primary border-primary/30 bg-primary/10 shadow-[0_0_15px_rgba(99,102,241,0.15)]" />
            </div>

            <div className="glass-panel rounded-2xl p-8 border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                <h2 className="text-2xl font-bold text-white mb-6 relative z-10">Recent Practice History</h2>
                {history.length > 0 ? (
                    <div className="space-y-4 relative z-10">
                        {history.map((session) => (
                            <div key={session._id} className="p-4 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors rounded-xl flex items-center justify-between">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-1">{session.type}</span>
                                    <p className="text-gray-300 font-medium truncate max-w-md">{session.prompt || session.input}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm text-gray-400 block">{new Date(session.createdAt).toLocaleDateString()}</span>
                                    {session.score !== undefined && (
                                        <span className="font-bold text-emerald-400 neon-text-success">Score: {session.score}/100</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-black/20 rounded-xl border border-dashed border-white/20 relative z-10">
                        <p className="text-gray-400 mb-6">No practice history found. Start practicing to see your progress here!</p>
                        <Link to="/practice" className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primaryHover transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]">
                            Start First Session
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

const DashboardCard = ({ title, icon, link, color }) => (
    <Link to={link} className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-primary/60 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(99,102,241,0.2)] group relative overflow-hidden">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 border ${color} transition-transform group-hover:scale-110`}>
            {React.cloneElement(icon, { size: 28 })}
        </div>
        <h3 className="font-bold text-xl text-white group-hover:text-primary transition-colors tracking-tight">{title}</h3>
        <p className="text-sm text-gray-400 mt-2 font-medium flex items-center gap-1 group-hover:text-gray-300 transition-colors">Start module <span className="group-hover:translate-x-1 transition-transform">&rarr;</span></p>
    </Link>
);

export default Dashboard;
