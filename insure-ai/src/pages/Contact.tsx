import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
    return (
        <div className="pt-20 pb-12 bg-slate-50 min-h-screen">
            {/* Header */}
            <div className="bg-primary py-12 mb-12">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Contact Us</h1>
                    <p className="text-slate-300 max-w-xl mx-auto">
                        Have questions about our corporate insurance plans? Our team is available 24/7 to assist you.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="name@company.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="How can we help?" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                                <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all min-h-[150px]" placeholder="Tell us more about your inquiry..."></textarea>
                            </div>
                            <button className="w-full btn btn-primary bg-primary text-white py-3 rounded-xl hover:bg-primary-light transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                                Send Message <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>

                    {/* Contact Info & Map */}
                    <div className="space-y-8">
                        <div className="grid gap-6">
                            <ContactCard
                                icon={<Phone className="w-6 h-6 text-accent" />}
                                title="Phone"
                                content="+1 (555) 123-4567"
                                description="Mon-Fri from 8am to 5pm"
                            />
                            <ContactCard
                                icon={<Mail className="w-6 h-6 text-accent" />}
                                title="Email"
                                content="support@insureai.com"
                                description="Online support 24/7"
                            />
                            <ContactCard
                                icon={<MapPin className="w-6 h-6 text-accent" />}
                                title="Office"
                                content="123 Innovation Dr."
                                description="Tech Valley, CA 94043"
                            />
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-slate-200 rounded-2xl h-64 w-full overflow-hidden relative">
                            {/* In a real app, embed Google Maps iframe here */}
                            <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-medium">
                                Interactive Map Component
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000"
                                alt="Map Location"
                                className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ContactCard = ({ icon, title, content, description }: { icon: React.ReactNode, title: string, content: string, description: string }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start gap-4">
        <div className="p-3 bg-slate-50 rounded-lg">
            {icon}
        </div>
        <div>
            <h3 className="font-bold text-slate-900">{title}</h3>
            <p className="text-accent font-medium">{content}</p>
            <p className="text-sm text-slate-500">{description}</p>
        </div>
    </div>
);
