import React, { useState } from 'react';
import { Calendar, Clock, User, CheckCircle } from 'lucide-react';

export const AppointmentBooking: React.FC = () => {
    const [step, setStep] = useState(1);
    const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const agents = [
        { id: '1', name: 'Sarah Wilson', specialty: 'Health Insurance', availability: 'Mon, Wed, Fri' },
        { id: '2', name: 'Michael Chen', specialty: 'Life Insurance', availability: 'Tue, Thu' },
        { id: '3', name: 'Emma Davis', specialty: 'Corporate Plans', availability: 'Mon-Fri' },
    ];

    return (
        <div className="pt-24 pb-12 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 max-w-4xl">
                <h1 className="text-3xl font-bold text-slate-900 mb-8 text-center">Book an Appointment</h1>

                {/* Progress Steps */}
                <div className="flex justify-center mb-12">
                    <div className="flex items-center gap-4">
                        <Step number={1} title="Select Agent" active={step >= 1} />
                        <div className={`w-12 h-1 bg-slate-200 rounded ${step >= 2 ? 'bg-accent' : ''}`}></div>
                        <Step number={2} title="Choose Time" active={step >= 2} />
                        <div className={`w-12 h-1 bg-slate-200 rounded ${step >= 3 ? 'bg-accent' : ''}`}></div>
                        <Step number={3} title="Confirm" active={step >= 3} />
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden min-h-[400px]">

                    {/* Step 1: Select Agent */}
                    {step === 1 && (
                        <div className="p-8">
                            <h2 className="text-xl font-bold mb-6">Select an Agent</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                {agents.map(agent => (
                                    <div
                                        key={agent.id}
                                        onClick={() => setSelectedAgent(agent.id)}
                                        className={`p-6 rounded-xl border cursor-pointer transition-all ${selectedAgent === agent.id
                                                ? 'border-accent bg-accent/5 ring-2 ring-accent/20'
                                                : 'border-slate-200 hover:border-accent/50'
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                                                <User className="w-6 h-6 text-slate-500" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900">{agent.name}</h3>
                                                <p className="text-sm text-accent font-medium">{agent.specialty}</p>
                                                <p className="text-xs text-slate-500 mt-1">{agent.availability}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 flex justify-end">
                                <button
                                    onClick={() => selectedAgent && setStep(2)}
                                    disabled={!selectedAgent}
                                    className="btn btn-primary bg-primary text-white px-8 py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next Step
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Select Date */}
                    {step === 2 && (
                        <div className="p-8">
                            <h2 className="text-xl font-bold mb-6">Select Data & Time</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                {['10:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'].map(time => (
                                    <button
                                        key={time}
                                        onClick={() => setSelectedDate(time)}
                                        className={`py-3 rounded-lg border text-sm font-medium transition-all ${selectedDate === time
                                                ? 'bg-accent text-white border-accent'
                                                : 'border-slate-200 hover:border-accent text-slate-600'
                                            }`}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                            <div className="mt-8 flex justify-between">
                                <button onClick={() => setStep(1)} className="text-slate-500 font-medium">Back</button>
                                <button
                                    onClick={() => selectedDate && setStep(3)}
                                    disabled={!selectedDate}
                                    className="btn btn-primary bg-primary text-white px-8 py-3 rounded-xl disabled:opacity-50"
                                >
                                    Next Step
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Confirm */}
                    {step === 3 && (
                        <div className="p-8 text-center py-16">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Appointment Confirmed!</h2>
                            <p className="text-slate-600 mb-8">You are booked with {agents.find(a => a.id === selectedAgent)?.name} at {selectedDate}.</p>
                            <button onClick={() => window.location.href = '/'} className="btn btn-primary bg-primary text-white px-8 py-3 rounded-xl">
                                Return Home
                            </button>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

const Step = ({ number, title, active }: { number: number, title: string, active: boolean }) => (
    <div className="flex flex-col items-center gap-2">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${active ? 'bg-accent text-white' : 'bg-slate-200 text-slate-500'
            }`}>
            {number}
        </div>
        <span className={`text-xs font-medium ${active ? 'text-accent' : 'text-slate-400'}`}>{title}</span>
    </div>
);
