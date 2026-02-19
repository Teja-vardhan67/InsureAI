import React, { useState } from 'react';
import { Users, Calendar, Activity, Search, Edit, Trash2 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'users' | 'appointments'>('users');

    const users = [
        { id: 1, name: 'John Doe', role: 'Customer', email: 'john@example.com', status: 'Active' },
        { id: 2, name: 'Sarah Wilson', role: 'Agent', email: 'sarah@insureai.com', status: 'Active' },
        { id: 3, name: 'Mike Brown', role: 'Customer', email: 'mike@test.com', status: 'Inactive' },
    ];

    return (
        <div className="pt-24 pb-12 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
                    <p className="text-slate-600">Platform overview and management</p>
                </div>

                {/* Stats Row */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">Total Users</p>
                            <h3 className="text-2xl font-bold text-slate-900">1,248</h3>
                        </div>
                        <div className="p-3 bg-blue-50 text-primary rounded-lg">
                            <Users className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">Active Appointments</p>
                            <h3 className="text-2xl font-bold text-slate-900">86</h3>
                        </div>
                        <div className="p-3 bg-teal-50 text-accent rounded-lg">
                            <Calendar className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">System Health</p>
                            <h3 className="text-2xl font-bold text-green-600">98%</h3>
                        </div>
                        <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                            <Activity className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex gap-4">
                            <button
                                onClick={() => setActiveTab('users')}
                                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'users' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                            >
                                User Management
                            </button>
                            <button
                                onClick={() => setActiveTab('appointments')}
                                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'appointments' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                            >
                                Appointments
                            </button>
                        </div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-accent w-full md:w-64"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Role</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {users.map(user => (
                                    <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">{user.name}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'Agent' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'
                                                }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-green-600' : 'bg-slate-500'}`}></span>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-1 text-slate-400 hover:text-accent transition-colors"><Edit className="w-4 h-4" /></button>
                                                <button className="p-1 text-slate-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center text-xs text-slate-500">
                        <span>Showing 3 of 1248 results</span>
                        <div className="flex gap-2">
                            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-white disabled:opacity-50" disabled>Previous</button>
                            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-white">Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
