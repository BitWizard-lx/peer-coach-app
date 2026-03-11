import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { MessageSquare, Mic, User as UserIcon, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass-panel sticky top-0 z-50 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
                            <MessageSquare className="h-8 w-8 text-primary group-hover:text-fuchsia-400 transition-colors drop-shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                            <span className="font-bold text-xl text-white tracking-wide">Peer<span className="text-primary neon-text">Coach</span></span>
                        </Link>
                        {user && (
                            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                <Link to="/dashboard" className="text-gray-300 hover:text-white hover:text-shadow-[0_0_8px_rgba(255,255,255,0.8)] px-3 py-2 rounded-md text-sm font-medium transition-all">Dashboard</Link>
                                <Link to="/practice" className="text-gray-300 hover:text-white hover:text-shadow-[0_0_8px_rgba(255,255,255,0.8)] px-3 py-2 rounded-md text-sm font-medium transition-all">Practice</Link>
                                <Link to="/aicoach" className="text-gray-300 hover:text-white hover:text-shadow-[0_0_8px_rgba(255,255,255,0.8)] px-3 py-2 rounded-md text-sm font-medium transition-all">AI Coach</Link>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-gray-300 hidden sm:block">Hello, <span className="text-white font-semibold">{user.name}</span></span>
                                <button 
                                    onClick={handleLogout}
                                    className="flex items-center gap-1 text-red-400 hover:text-red-300 hover:drop-shadow-[0_0_8px_rgba(248,113,113,0.8)] px-3 py-2 rounded-md text-sm font-medium transition-all"
                                >
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex space-x-4 items-center">
                                <Link to="/login" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Login</Link>
                                <Link to="/register" className="bg-primary/80 hover:bg-primary border border-primary/50 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-[0_0_15px_rgba(99,102,241,0.5)] hover:shadow-[0_0_25px_rgba(99,102,241,0.8)]">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
