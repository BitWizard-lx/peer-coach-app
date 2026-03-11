import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Practice from './pages/Practice';
import Grammar from './pages/Grammar';
import Interview from './pages/Interview';
import AICoach from './pages/AICoach';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { AuthProvider, AuthContext } from './context/AuthContext';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
    const { user, loading } = React.useContext(AuthContext);
    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    return user ? children : <Navigate to="/login" />;
};

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <div className="flex flex-col min-h-screen bg-transparent font-sans">
                    <Navbar />
                    <main className="flex-1 flex flex-col items-center w-full">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            
                            {/* Protected Routes */}
                            <Route path="/dashboard" element={
                                <ProtectedRoute><Dashboard /></ProtectedRoute>
                            } />
                            <Route path="/practice" element={
                                <ProtectedRoute><Practice /></ProtectedRoute>
                            } />
                            <Route path="/grammar" element={
                                <ProtectedRoute><Grammar /></ProtectedRoute>
                            } />
                            <Route path="/interview" element={
                                <ProtectedRoute><Interview /></ProtectedRoute>
                            } />
                            <Route path="/aicoach" element={
                                <ProtectedRoute><AICoach /></ProtectedRoute>
                            } />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </AuthProvider>
    );
};

export default App;
