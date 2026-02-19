import React from 'react';
import { Shield, Facebook, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-6 text-white">
                            <Shield className="w-8 h-8 text-accent" />
                            <span className="text-2xl font-bold">Insure<span className="text-accent">AI</span></span>
                        </div>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Revolutionizing corporate insurance with artificial intelligence. Data-driven, secure, and personalized for your business needs.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink icon={<Facebook className="w-5 h-5" />} />
                            <SocialLink icon={<Twitter className="w-5 h-5" />} />
                            <SocialLink icon={<Linkedin className="w-5 h-5" />} />
                            <SocialLink icon={<Instagram className="w-5 h-5" />} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link to="/features" className="hover:text-accent transition-colors">Features</Link></li>
                            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Services</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-accent transition-colors">Corporate Health</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Term Life Insurance</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Accident Cover</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Employee Benefits</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Stay Updated</h4>
                        <p className="text-slate-400 mb-4">Subscribe to our newsletter for the latest updates.</p>
                        <form className="flex gap-2">
                            <div className="relative flex-1">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="w-full pl-9 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-accent text-white placeholder-slate-500"
                                />
                            </div>
                            <button className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg font-medium transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        © 2024 InsureAI Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-slate-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialLink = ({ icon }: { icon: React.ReactNode }) => (
    <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300">
        {icon}
    </a>
)
