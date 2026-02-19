import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
    const { isAuthenticated, user, logout } = useAuth();
    return (
        <nav className="fixed top-0 left-0 w-full z-50 glass-panel bg-white/80 border-b border-gray-100">
            <div className="container mx-auto flex items-center justify-between h-16">
                <Link to="/" className="text-2xl font-bold flex items-center gap-2 text-primary-dark">
                    <Shield className="w-8 h-8 text-accent" />
                    <span className="text-primary-dark">Insure<span className="text-accent">AI</span></span>
                </Link>

                <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
                    <Link to="/" className="hover:text-accent transition-colors">Home</Link>
                    <Link to="/features" className="hover:text-accent transition-colors">Features</Link>
                    <Link to="/about" className="hover:text-accent transition-colors">About Us</Link>
                    <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
                </div>

                <div className="flex items-center gap-4">
                    {isAuthenticated && user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-slate-600">Hi, {user.name}</span>
                            <Link
                                to={user.role === 'Admin' ? '/dashboard/admin' : user.role === 'Agent' ? '/dashboard/agent' : '/dashboard'}
                                className="text-primary-dark hover:text-accent font-medium transition-colors"
                            >
                                Dashboard
                            </Link>
                            <button
                                onClick={logout}
                                className="btn btn-outline text-sm px-4 py-2 border border-slate-300 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="text-slate-600 hover:text-primary-dark font-medium transition-colors">Login</Link>
                            <Link to="/register" className="btn btn-primary text-sm px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors">Get Started</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};
