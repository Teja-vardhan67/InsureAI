import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const CustomerDashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="pt-24 container mx-auto px-4 pb-12">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">
                    Welcome, {user?.name}!
                </h1>
                <p className="text-slate-600 mb-8">
                    This is your customer dashboard. Here you can view your active policies and upcoming appointments.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                        <h3 className="font-semibold text-lg mb-2">My Policies</h3>
                        <p className="text-sm text-slate-500">You currently have no active policies.</p>
                        <button className="mt-4 text-accent font-medium text-sm hover:underline">Browse Policies</button>
                    </div>

                    <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                        <h3 className="font-semibold text-lg mb-2">Upcoming Appointments</h3>
                        <p className="text-sm text-slate-500">No appointments scheduled.</p>
                        <Link to="/book-appointment" className="mt-4 inline-block text-accent font-medium text-sm hover:underline">Book an Appointment</Link>
                    </div>

                    <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                        <h3 className="font-semibold text-lg mb-2">Account Settings</h3>
                        <p className="text-sm text-slate-500">Manage your profile and preferences.</p>
                        <button className="mt-4 text-accent font-medium text-sm hover:underline">Edit Profile</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
