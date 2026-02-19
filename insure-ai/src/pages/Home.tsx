import React from 'react';
import { ArrowRight, ShieldCheck, Users, Calendar, Activity, BarChart3, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-b from-slate-50 to-white py-20 lg:py-32 overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="lg:w-1/2">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                                </span>
                                AI-Powered Insurance Platform
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight tracking-tight">
                                Insurance made <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Intelligent.</span>
                            </h1>
                            <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
                                Streamline your corporate policy management with our AI-driven platform.
                                Job selection, appointment scheduling, and agent management re-imagined.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/register" className="btn btn-primary bg-primary text-white px-8 py-4 rounded-xl hover:bg-primary-light transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                                    Get Started <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link to="/features" className="btn btn-outline border border-slate-200 text-slate-700 px-8 py-4 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center">
                                    View Features
                                </Link>
                            </div>

                            <div className="mt-12 flex items-center gap-8 text-slate-400">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-accent" />
                                    <span className="text-sm font-medium">Secure Data</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="w-5 h-5 text-accent" />
                                    <span className="text-sm font-medium">24/7 Support</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 rotate-2 hover:rotate-0 transition-transform duration-500">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-800">Policy Performance</h3>
                                        <p className="text-sm text-slate-500">Real-time analytics</p>
                                    </div>
                                    <div className="p-2 bg-slate-50 rounded-lg">
                                        <BarChart3 className="w-6 h-6 text-accent" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="h-2 bg-slate-100 rounded-full w-full overflow-hidden">
                                        <div className="h-full bg-accent w-3/4 rounded-full"></div>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full w-2/3 overflow-hidden">
                                        <div className="h-full bg-primary w-1/2 rounded-full"></div>
                                    </div>
                                    <div className="flex justify-between text-xs text-slate-500 mt-2">
                                        <span>Claim Processing</span>
                                        <span className="font-bold text-slate-900">92% Efficiency</span>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative background blobs */}
                            <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10"></div>
                            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Powerful Features for Modern Insurance</h2>
                        <p className="text-slate-600">Everything you need to manage corporate policies, appointments, and agents in one unified platform.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Calendar className="w-6 h-6 text-white" />}
                            title="Smart Scheduling"
                            description="AI-powered appointment booking system that prevents conflicts and optimizing agent availability."
                        />
                        <FeatureCard
                            icon={<Activity className="w-6 h-6 text-white" />}
                            title="Agent Management"
                            description="Comprehensive dashboard for agents to manage their profiles, schedules, and client interactions."
                        />
                        <FeatureCard
                            icon={<Lock className="w-6 h-6 text-white" />}
                            title="Secure Data"
                            description="Enterprise-grade security for all patient and policy holder information with role-based access."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
        <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
);
