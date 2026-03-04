import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Save, Plus, X, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface TimeSlot {
    day: string;
    startTime: string;
    endTime: string;
    isAvailable: boolean;
}

interface Appointment {
    id: number;
    date: string;
    status: string;
    reason: string;
    customerName: string;
    customerEmail: string;
}

export const AgentDashboard: React.FC = () => {
    const { user } = useAuth();
    const [slots, setSlots] = useState<TimeSlot[]>([]);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [status, setStatus] = useState<'idle' | 'loading' | 'saving' | 'error' | 'success'>('loading');
    const [message, setMessage] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);

    // Modal state
    const [newDay, setNewDay] = useState('Monday');
    const [newStart, setNewStart] = useState('09:00');
    const [newEnd, setNewEnd] = useState('17:00');

    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    useEffect(() => {
        if (user?.id) {
            fetchAvailability();
            fetchAppointments();
        }
    }, [user?.id]);

    const fetchAppointments = async () => {
        try {
            const res = await fetch(`/api/appointments/agent/${user?.id}`);
            const data = await res.json();
            if (res.ok) setAppointments(data.appointments || []);
        } catch (err) {
            console.error('Failed to fetch appointments:', err);
        }
    };

    const fetchAvailability = async () => {
        try {
            const res = await fetch(`/api/availability/${user?.id}`);
            const data = await res.json();
            if (res.ok) {
                setSlots(data.availability || []);
                setStatus('idle');
            } else {
                throw new Error(data.message || 'Failed to fetch schedule');
            }
        } catch (err: any) {
            setStatus('error');
            setMessage(err.message);
        }
    };

    const handleSaveSchedule = async () => {
        setStatus('saving');
        setMessage('');
        try {
            const res = await fetch('/api/availability', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    agentId: user?.id,
                    schedule: slots
                })
            });
            const data = await res.json();
            if (res.ok) {
                setStatus('success');
                setMessage('Availability saved successfully!');
                setTimeout(() => setStatus('idle'), 3000);
            } else {
                throw new Error(data.message || 'Failed to save');
            }
        } catch (err: any) {
            setStatus('error');
            setMessage(err.message);
        }
    };

    const handleAddSlot = () => {
        // Prevent exact duplicates
        if (slots.some(s => s.day === newDay && s.startTime === newStart && s.endTime === newEnd)) {
            alert('This slot already exists!');
            return;
        }

        setSlots([...slots, { day: newDay, startTime: newStart, endTime: newEnd, isAvailable: true }]);
        setShowAddModal(false);
    };

    const handleDeleteSlot = (index: number) => {
        const newSlots = [...slots];
        newSlots.splice(index, 1);
        setSlots(newSlots);
    };

    const handleUpdateStatus = async (id: number, newStatus: string) => {
        try {
            const res = await fetch(`/api/appointments/${id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) {
                // Refresh list
                fetchAppointments();
            }
        } catch (err) {
            console.error('Error updating status:', err);
        }
    };

    if (status === 'loading') {
        return <div className="pt-32 text-center text-slate-500">Loading dashboard...</div>;
    }

    return (
        <div className="pt-24 pb-12 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Agent Dashboard</h1>
                        <p className="text-slate-600">Manage your availability and appointments</p>
                    </div>
                    <button
                        onClick={handleSaveSchedule}
                        disabled={status === 'saving'}
                        className="btn btn-primary bg-primary text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-light disabled:opacity-50"
                    >
                        <Save className="w-4 h-4" /> {status === 'saving' ? 'Saving...' : 'Save Schedule'}
                    </button>
                </div>

                {status === 'success' && (
                    <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 flex items-center gap-2 rounded-r">
                        <Save className="w-5 h-5" />
                        <p>{message}</p>
                    </div>
                )}

                {status === 'error' && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-2 rounded-r">
                        <AlertCircle className="w-5 h-5" />
                        <p>{message}</p>
                    </div>
                )}

                {/* Main Content Area */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Col: Setup Availability */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                <h2 className="text-lg font-bold text-slate-900">Your Weekly Schedule</h2>
                                <button
                                    onClick={() => setShowAddModal(true)}
                                    className="text-accent hover:bg-accent/10 px-3 py-1.5 rounded flex items-center gap-1 text-sm font-medium transition-colors"
                                >
                                    <Plus className="w-4 h-4" /> Add Slot
                                </button>
                            </div>

                            {slots.length === 0 ? (
                                <div className="p-12 text-center text-slate-500">
                                    <Clock className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                                    <p>No availability slots defined.</p>
                                    <p className="text-sm">Click "Add Slot" to start building your schedule.</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-100">
                                    {slots.map((slot, index) => (
                                        <div key={index} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                                                    <Calendar className="w-5 h-5 text-slate-500" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-slate-900">{slot.day}</h3>
                                                    <p className="text-sm text-slate-500">{slot.startTime} - {slot.endTime}</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleDeleteSlot(index)}
                                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                                title="Remove Slot"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {slots.length > 0 && (
                                <div className="p-4 bg-amber-50 text-amber-700 text-sm border-t border-amber-100">
                                    <strong>Note:</strong> Changes are not live until you click "Save Schedule" at the top.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Col: Stats & Appointments */}
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <StatCard title="Active Slots" value={slots.length.toString()} icon={<Calendar className="text-accent w-5 h-5" />} />
                            <StatCard title="Total Appts" value={appointments.length.toString()} icon={<Clock className="text-orange-500 w-5 h-5" />} />
                        </div>

                        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="p-6 border-b border-slate-100">
                                <h2 className="text-lg font-bold text-slate-900">Upcoming Appointments</h2>
                            </div>

                            {appointments.length === 0 ? (
                                <div className="p-8 text-center text-slate-500 text-sm">
                                    No appointments scheduled yet.
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
                                    {appointments.map((appt) => (
                                        <div key={appt.id} className="p-5 hover:bg-slate-50 transition-colors">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="font-semibold text-slate-900">{appt.customerName}</h3>
                                                    <p className="text-sm text-slate-500">{appt.customerEmail}</p>
                                                    <p className="text-xs text-slate-400 mt-1">{new Date(appt.date).toLocaleString()}</p>
                                                </div>
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${appt.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                                    appt.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                        'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {appt.status}
                                                </span>
                                            </div>

                                            {appt.reason && (
                                                <p className="text-sm text-slate-600 mt-2 bg-slate-50 p-2 rounded border border-slate-100">
                                                    "{appt.reason}"
                                                </p>
                                            )}

                                            {appt.status === 'Pending' && (
                                                <div className="flex gap-2 mt-4">
                                                    <button
                                                        onClick={() => handleUpdateStatus(appt.id, 'Confirmed')}
                                                        className="flex-1 py-1.5 bg-accent text-white rounded text-sm font-medium hover:bg-accent/90"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button
                                                        onClick={() => handleUpdateStatus(appt.id, 'Cancelled')}
                                                        className="flex-1 py-1.5 bg-slate-100 text-slate-700 rounded text-sm font-medium hover:bg-slate-200"
                                                    >
                                                        Decline
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Add Slot Modal */}
                {showAddModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
                        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
                            <div className="flex justify-between items-center p-6 border-b border-slate-100">
                                <h3 className="text-lg font-bold text-slate-900">Add Availability Slot</h3>
                                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Day of Week</label>
                                    <select
                                        value={newDay}
                                        onChange={(e) => setNewDay(e.target.value)}
                                        className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-accent outline-none"
                                    >
                                        {daysOfWeek.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Start Time</label>
                                        <input
                                            type="time"
                                            value={newStart}
                                            onChange={(e) => setNewStart(e.target.value)}
                                            className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-accent outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">End Time</label>
                                        <input
                                            type="time"
                                            value={newEnd}
                                            onChange={(e) => setNewEnd(e.target.value)}
                                            className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-accent outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowAddModal(false)}
                                    className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddSlot}
                                    className="px-4 py-2 bg-primary text-white font-medium hover:bg-primary-light rounded-lg transition-colors"
                                >
                                    Add Slot
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
        <div>
            <p className="text-sm text-slate-500 mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg">
            {icon}
        </div>
    </div>
);
