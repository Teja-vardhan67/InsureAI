import React, { useState } from 'react';
import { Calendar, Clock, Save, Plus, X } from 'lucide-react';

interface TimeSlot {
    id: string;
    day: string;
    startTime: string;
    endTime: string;
}

export const AgentDashboard: React.FC = () => {
    const [slots, setSlots] = useState<TimeSlot[]>([
        { id: '1', day: 'Monday', startTime: '09:00', endTime: '17:00' },
        { id: '2', day: 'Wednesday', startTime: '10:00', endTime: '16:00' },
    ]);

    const [showAddModal, setShowAddModal] = useState(false);

    const handleDelete = (id: string) => {
        setSlots(slots.filter(s => s.id !== id));
    };

    return (
        <div className="pt-24 pb-12 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Agent Dashboard</h1>
                        <p className="text-slate-600">Manage your availability and appointments</p>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="btn btn-primary bg-primary text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-light"
                    >
                        <Plus className="w-4 h-4" /> Add Availability
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Total Appointments" value="24" icon={<Calendar className="text-accent" />} />
                    <StatCard title="Pending Requests" value="3" icon={<Clock className="text-orange-500" />} />
                    <StatCard title="This Month" value="156" icon={<Save className="text-green-500" />} />
                </div>

                {/* Availability List */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h2 className="text-lg font-bold text-slate-900">Weekly Schedule</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {slots.map(slot => (
                            <div key={slot.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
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
                                    onClick={() => handleDelete(slot.id)}
                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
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
