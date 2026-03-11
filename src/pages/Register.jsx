import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { UserPlus, Loader2 } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await register(name, email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 w-full relative z-10">
            <div className="max-w-md w-full glass-panel p-8 rounded-2xl border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                
                <div className="text-center mb-8 relative z-10">
                    <div className="mx-auto h-16 w-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-inner transform -rotate-3">
                        <UserPlus className="h-8 w-8 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)] rotate-3" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-primary">Account</span></h2>
                    <p className="mt-3 text-gray-400">Start improving your communication today</p>
                </div>
                
                {error && <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-sm text-red-400 font-medium relative z-10">{error}</div>}

                <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-bold tracking-wide text-gray-300 mb-2">Full Name</label>
                        <input
                            type="text"
                            required
                            className="w-full px-5 py-3 glass-input rounded-xl outline-none transition-all placeholder-gray-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold tracking-wide text-gray-300 mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full px-5 py-3 glass-input rounded-xl outline-none transition-all placeholder-gray-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold tracking-wide text-gray-300 mb-2">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full px-5 py-3 glass-input rounded-xl outline-none transition-all placeholder-gray-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-4 flex justify-center items-center py-4 px-4 bg-primary text-white font-bold rounded-xl hover:bg-primaryHover disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] active:scale-95"
                    >
                        {loading && <Loader2 size={20} className="animate-spin mr-3" />}
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-gray-400 relative z-10">
                    Already have an account?{' '}
                    <Link to="/login" className="font-bold text-fuchsia-400 hover:text-fuchsia-300 neon-text transition-colors">
                        Sign in instead
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
