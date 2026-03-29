import React, { useState, useEffect } from 'react';
import { Users, Activity, Trash2, Shield } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'users' | 'appointments' | 'plans'>('users');
    const [users, setUsers] = useState<any[]>([]);
    const [plans, setPlans] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [usersRes, plansRes] = await Promise.all([
                fetch('/api/admin/users'),
                fetch('/api/admin/plans')
            ]);
            if (usersRes.ok) {
                const usersData = await usersRes.json();
                setUsers(usersData);
            }
            if (plansRes.ok) {
                const plansData = await plansRes.json();
                setPlans(plansData);
            }
        } catch (error) {
            console.error("Failed to fetch admin data", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id: number) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setUsers(users.filter(u => u.ID !== id));
            } else {
                alert("Failed to delete user. There might be constraint dependencies.");
            }
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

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
                            <h3 className="text-2xl font-bold text-slate-900">{users.length}</h3>
                        </div>
                        <div className="p-3 bg-blue-50 text-primary rounded-lg">
                            <Users className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">Total Plans</p>
                            <h3 className="text-2xl font-bold text-slate-900">{plans.length}</h3>
                        </div>
                        <div className="p-3 bg-teal-50 text-accent rounded-lg">
                            <Shield className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">System Health</p>
                            <h3 className="text-2xl font-bold text-green-600">99%</h3>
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
                                onClick={() => setActiveTab('plans')}
                                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'plans' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                            >
                                Plan Management
                            </button>
                            <button
                                onClick={() => setActiveTab('appointments')}
                                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'appointments' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                            >
                                Appointments
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto min-h-[300px]">
                        {loading ? (
                            <p className="p-6 text-slate-500 text-sm">Loading...</p>
                        ) : activeTab === 'users' ? (
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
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
                                        <tr key={user.ID} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-900">{user.NAME}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.ROLE === 'Agent' ? 'bg-purple-100 text-purple-800' : 
                                                    user.ROLE === 'Admin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                                                    }`}>
                                                    {user.ROLE}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-600">{user.EMAIL}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${user.STATUS ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'}`}>
                                                    {user.STATUS ? 'Verified' : 'Pending'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button onClick={() => deleteUser(user.ID)} className="p-1 text-slate-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : activeTab === 'plans' ? (
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Plan Name</th>
                                        <th className="px-6 py-4">Policy #</th>
                                        <th className="px-6 py-4">Coverage</th>
                                        <th className="px-6 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {plans.length === 0 ? (
                                        <tr><td colSpan={5} className="px-6 py-4 text-center text-slate-500">No active plans found</td></tr>
                                    ) : plans.map(plan => (
                                        <tr key={plan.ID} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-900">{plan.CUSTOMER_NAME}</td>
                                            <td className="px-6 py-4 text-slate-600">{plan.PLAN_NAME}</td>
                                            <td className="px-6 py-4 text-slate-600">{plan.POLICY_NUMBER}</td>
                                            <td className="px-6 py-4 font-medium">${plan.COVERAGE_AMOUNT?.toLocaleString()}</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    {plan.STATUS}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="p-6 text-slate-500 text-sm">
                                Appointment management features are currently being upgraded.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
