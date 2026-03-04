import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, User, FileText, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';

interface Agent {
    id: number;
    name: string;
    email: string;
}

interface TimeSlot {
    day: string;
    startTime: string;
    endTime: string;
}

export const AppointmentBooking: React.FC = () => {
    const { user } = useAuth();
    const [agents, setAgents] = useState<Agent[]>([]);
    const [selectedAgent, setSelectedAgent] = useState<string>('');
    const [agentAvailability, setAgentAvailability] = useState<TimeSlot[]>([]);

    // Form state
    const [selectedDate, setSelectedDate] = useState<string>('');
    const [selectedSlot, setSelectedSlot] = useState<string>('');
    const [reason, setReason] = useState<string>('');

    const [status, setStatus] = useState<'idle' | 'loading' | 'submitting' | 'success' | 'error'>('loading');
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchAgents();
    }, []);

    const fetchAgents = async () => {
        try {
            const res = await fetch('/api/appointments/agents');
            const data = await res.json();
            if (res.ok) {
                setAgents(data.agents || []);
                setStatus('idle');
            } else {
                throw new Error(data.message || 'Failed to load agents');
            }
        } catch (err: any) {
            setStatus('error');
            setMessage(err.message);
        }
    };

    const fetchAvailability = async (agentId: string) => {
        try {
            const res = await fetch(`/api/availability/${agentId}`);
            const data = await res.json();
            if (res.ok) {
                setAgentAvailability(data.availability || []);
                // Reset selected slot when agent changes
                setSelectedSlot('');
                setSelectedDate('');
            }
        } catch (err) {
            console.error('Failed to load availability', err);
        }
    };

    const handleAgentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const agentId = e.target.value;
        setSelectedAgent(agentId);
        if (agentId) {
            fetchAvailability(agentId);
        } else {
            setAgentAvailability([]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedAgent || !selectedDate || !selectedSlot) {
            setStatus('error');
            setMessage('Please select an agent, date, and a time slot.');
            return;
        }

        setStatus('submitting');
        setMessage('');

        try {
            // Combine date and time slot into a timestamp string expected by Oracle (YYYY-MM-DD HH24:MI:SS)
            // Example selectedDate: "2024-05-20"
            // Example selectedSlot: "09:00 - 10:00" -> We just take the start time for the timestamp
            const startTimeStr = selectedSlot.split(' - ')[0]; // "09:00"
            const appointmentDateObj = new Date(`${selectedDate}T${startTimeStr}:00`);

            // Format to YYYY-MM-DD HH24:MI:SS
            const pad = (n: number) => n.toString().padStart(2, '0');
            const formattedDate = `${appointmentDateObj.getFullYear()}-${pad(appointmentDateObj.getMonth() + 1)}-${pad(appointmentDateObj.getDate())} ${pad(appointmentDateObj.getHours())}:${pad(appointmentDateObj.getMinutes())}:${pad(appointmentDateObj.getSeconds())}`;

            const res = await fetch('/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerId: user?.id,
                    agentId: selectedAgent,
                    appointmentDate: formattedDate,
                    reason: reason
                })
            });

            const data = await res.json();
            if (res.ok) {
                setStatus('success');
                setMessage('Appointment requested successfully! The agent will review your request.');
                // Clear form
                setSelectedAgent('');
                setSelectedDate('');
                setSelectedSlot('');
                setReason('');
                setAgentAvailability([]);
            } else {
                throw new Error(data.message || 'Failed to book appointment');
            }
        } catch (err: any) {
            setStatus('error');
            setMessage(err.message);
        }
    };

    // Helper to get day name from a date string (YYYY-MM-DD)
    const getDayOfWeek = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { weekday: 'long' });
    };

    // Filter available slots based on the selected date
    const availableSlotsForDate = selectedDate
        ? agentAvailability.filter(slot => slot.day === getDayOfWeek(selectedDate))
        : [];

    return (
        <div className="pt-24 pb-12 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Book an Appointment</h1>
                    <p className="text-slate-600">Schedule a consultation with our insurance experts</p>
                </div>

                {status === 'success' ? (
                    <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-100">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Booking Requested!</h2>
                        <p className="text-slate-700 mb-6">{message}</p>
                        <button
                            onClick={() => setStatus('idle')}
                            className="btn btn-primary bg-primary text-white py-2 px-6 rounded-xl hover:bg-primary-light transition-all inline-flex items-center gap-2"
                        >
                            Book Another Session <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">

                        {/* Left Side: Form */}
                        <div className="p-8 md:w-2/3 border-r border-slate-100">

                            {status === 'error' && (
                                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-2 rounded-r">
                                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                    <p>{message}</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">

                                {/* Step 1: Select Agent */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">1. Select an Agent</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        <select
                                            required
                                            value={selectedAgent}
                                            onChange={handleAgentChange}
                                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white appearance-none"
                                        >
                                            <option value="">Choose an expert...</option>
                                            {agents.map(agent => (
                                                <option key={agent.id} value={agent.id}>{agent.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Step 2: Select Date (Only valid dates where agent is available) */}
                                {selectedAgent && agentAvailability.length > 0 && (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">2. Select a Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <input
                                                type="date"
                                                required
                                                min={new Date().toISOString().split('T')[0]}
                                                value={selectedDate}
                                                onChange={(e) => setSelectedDate(e.target.value)}
                                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                )}

                                {selectedAgent && agentAvailability.length === 0 && (
                                    <div className="p-4 bg-amber-50 text-amber-700 text-sm border-l-4 border-amber-500 rounded-r">
                                        This agent has not set any working hours yet. Please choose another agent.
                                    </div>
                                )}

                                {/* Step 3: Select Time Slot */}
                                {selectedDate && availableSlotsForDate.length > 0 && (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                            <span>3. Choose Time Slot for {getDayOfWeek(selectedDate)}</span>
                                        </label>
                                        <div className="grid grid-cols-2 gap-3 mt-2">
                                            {availableSlotsForDate.map((slot, idx) => {
                                                // Create 1-hour intervals for simplicity based on start time
                                                // E.g., if availability is 09:00 - 12:00, generate individual 1-hour slots
                                                // For this simple version, we'll just allow booking the start time of the availability block, 
                                                // or simulate 1-hour slots. Let's do 1-hour block slots.

                                                const startHour = parseInt(slot.startTime.split(':')[0]);
                                                const endHour = parseInt(slot.endTime.split(':')[0]);
                                                const generatedSlots = [];

                                                for (let i = startHour; i < endHour; i++) {
                                                    const sTime = `${i.toString().padStart(2, '0')}:00`;
                                                    const eTime = `${(i + 1).toString().padStart(2, '0')}:00`;
                                                    const val = `${sTime} - ${eTime}`;

                                                    generatedSlots.push(
                                                        <button
                                                            key={`${idx}-${i}`}
                                                            type="button"
                                                            onClick={() => setSelectedSlot(val)}
                                                            className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all text-left ${selectedSlot === val
                                                                ? 'bg-primary/5 border-primary text-primary ring-1 ring-primary'
                                                                : 'border-slate-200 text-slate-600 hover:border-slate-300'
                                                                }`}
                                                        >
                                                            {val}
                                                        </button>
                                                    );
                                                }
                                                return generatedSlots;
                                            })}
                                        </div>
                                    </div>
                                )}

                                {/* No slots for selected day */}
                                {selectedDate && availableSlotsForDate.length === 0 && agentAvailability.length > 0 && (
                                    <div className="p-4 bg-amber-50 text-amber-700 text-sm border-l-4 border-amber-500 rounded-r flex items-start gap-2">
                                        <Clock className="w-5 h-5 flex-shrink-0" />
                                        <p>The agent is not available on {getDayOfWeek(selectedDate)}s. They work on: {Array.from(new Set(agentAvailability.map(s => s.day))).join(', ')}.</p>
                                    </div>
                                )}

                                {/* Step 4: Reason */}
                                {selectedSlot && (
                                    <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                                        <label className="block text-sm font-medium text-slate-700 mb-2">4. Reason for Appointment (Optional)</label>
                                        <div className="relative">
                                            <FileText className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                            <textarea
                                                value={reason}
                                                onChange={(e) => setReason(e.target.value)}
                                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all min-h-[100px]"
                                                placeholder="Briefly describe what you'd like to discuss..."
                                            ></textarea>
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'submitting' || !selectedSlot}
                                    className="w-full mt-6 btn btn-primary bg-primary text-white py-3.5 rounded-xl hover:bg-primary-light transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {status === 'submitting' ? 'Confirming...' : 'Confirm Appointment'}
                                </button>
                            </form>
                        </div>

                        {/* Right Side: Summary Card */}
                        <div className="md:w-1/3 bg-slate-50 p-8">
                            <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">Booking Summary</h3>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary-light flex-shrink-0">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Agent</p>
                                        <p className="text-sm font-medium text-slate-900 mt-1">
                                            {selectedAgent ? agents.find(a => a.id.toString() === selectedAgent)?.name : 'Not selected'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary-light flex-shrink-0">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Date</p>
                                        <p className="text-sm font-medium text-slate-900 mt-1">
                                            {selectedDate ? new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Not selected'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary-light flex-shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Time</p>
                                        <p className="text-sm font-medium text-slate-900 mt-1">
                                            {selectedSlot || 'Not selected'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-200">
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Our consultation services map your unique corporate needs with the best insurance policies provided by our experts.
                                </p>
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};
