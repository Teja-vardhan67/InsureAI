import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar, Shield, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface Appointment {
    id: number;
    date: string;
    status: string;
    reason: string;
    agentName: string;
}

interface Plan {
    id: number;
    plan_name: string;
    policy_number: string;
    coverage_amount: number;
    status: string;
}

export const CustomerDashboard: React.FC = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [plans, setPlans] = useState<Plan[]>([]);
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const [isEditing, setIsEditing] = useState(false);
    const [profileForm, setProfileForm] = useState({
        dob: '',
        blood_group: '',
        medical_history: '',
        address: ''
    });

    useEffect(() => {
        if (user?.id) {
            fetchData();
        }
    }, [user?.id]);

    const fetchData = async () => {
        try {
            const [apptRes, planRes, profRes] = await Promise.all([
                fetch(`/api/appointments/customer/${user?.id}`),
                fetch(`/api/plans/${user?.id}`),
                fetch(`/api/plans/profile/${user?.id}`)
            ]);

            const apptData = await apptRes.json();
            const planData = await planRes.json();
            const profData = await profRes.json();

            if (apptRes.ok) setAppointments(apptData.appointments || []);
            if (planRes.ok) setPlans(planData.plans || []);
            if (profRes.ok && profData.profile) {
                setProfile(profData.profile);
                // format date for input field
                const dobStr = profData.profile.DOB ? new Date(profData.profile.DOB).toISOString().split('T')[0] : '';
                setProfileForm({
                    dob: dobStr,
                    blood_group: profData.profile.BLOOD_GROUP || '',
                    medical_history: profData.profile.MEDICAL_HISTORY || '',
                    address: profData.profile.ADDRESS || ''
                });
            }
        } catch (err) {
            console.error('Failed to fetch data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleProfileSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`/api/plans/profile/${user?.id}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileForm)
            });
            if (res.ok) {
                setIsEditing(false);
                fetchData(); // refresh the profile data
                alert("Profile saved successfully!");
            } else {
                const errorData = await res.json();
                alert(`Failed to save profile: ${errorData.error || 'Server error'}`);
            }
        } catch (error) {
            console.error("Error saving profile:", error);
            alert("Network error. Could not reach the server to save profile.");
        }
    };

    return (
        <div className="pt-24 container mx-auto px-4 pb-12">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">
                    Welcome, {user?.name}!
                </h1>
                <p className="text-slate-600 mb-8">
                    This is your customer dashboard. Here you can view your active policies, upcoming appointments, and manage your profile.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Appointments Column */}
                    <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 flex flex-col min-h-[400px]">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-lg">Upcoming Appointments</h3>
                            <Clock className="w-5 h-5 text-slate-400" />
                        </div>

                        <div className="flex-1 overflow-y-auto mb-4">
                            {loading ? (
                                <p className="text-sm text-slate-500">Loading...</p>
                            ) : appointments.length === 0 ? (
                                <p className="text-sm text-slate-500">No appointments scheduled.</p>
                            ) : (
                                <div className="space-y-3">
                                    {appointments.map(appt => (
                                        <div key={appt.id} className="p-3 bg-white border border-slate-100 rounded-lg shadow-sm">
                                            <div className="flex justify-between items-start mb-1">
                                                <h4 className="font-medium text-slate-900">{appt.agentName}</h4>
                                                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${appt.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                                        appt.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                            'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {appt.status}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                                                <Calendar className="w-3 h-3" />
                                                {new Date(appt.date).toLocaleString()}
                                            </div>
                                            {appt.reason && (
                                                <p className="text-xs text-slate-600 truncate" title={appt.reason}>
                                                    "{appt.reason}"
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mt-auto pt-4 border-t border-slate-200">
                            <Link to="/book-appointment" className="bg-primary text-white w-full py-2.5 rounded-lg text-sm font-medium hover:bg-primary-light transition-colors text-center block">
                                Book an Appointment
                            </Link>
                        </div>
                    </div>

                    {/* Plans and Profile Column */}
                    <div className="space-y-6">
                        {/* Policies Section */}
                        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 min-h-[200px]">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-lg">My Policies</h3>
                                <Shield className="w-5 h-5 text-slate-400" />
                            </div>
                            
                            {loading ? (
                                <p className="text-sm text-slate-500">Loading...</p>
                            ) : plans.length === 0 ? (
                                <p className="text-sm text-slate-500">You currently have no active policies.</p>
                            ) : (
                                <div className="space-y-3">
                                    {plans.map(plan => (
                                        <div key={plan.id} className="p-4 bg-white border border-slate-100 rounded-lg shadow-sm border-l-4 border-l-accent">
                                            <div className="flex justify-between">
                                                <h4 className="font-medium text-slate-900">{plan.plan_name}</h4>
                                                <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded-full">{plan.status}</span>
                                            </div>
                                            <p className="text-xs text-slate-500 mt-1">Policy #: {plan.policy_number}</p>
                                            <p className="text-sm font-semibold text-slate-700 mt-2">Coverage: ${plan.coverage_amount?.toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Profile Section */}
                        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-lg">Medical Profile</h3>
                                {!isEditing && (
                                    <button 
                                        onClick={() => setIsEditing(true)}
                                        className="text-accent font-medium text-sm hover:underline"
                                    >
                                        Edit Profile
                                    </button>
                                )}
                            </div>

                            {isEditing ? (
                                <form onSubmit={handleProfileSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 mb-1">Date of Birth</label>
                                            <input 
                                                type="date" 
                                                required 
                                                className="w-full text-sm p-2 border border-slate-200 rounded-lg"
                                                value={profileForm.dob}
                                                onChange={e => setProfileForm({...profileForm, dob: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 mb-1">Blood Group</label>
                                            <select 
                                                className="w-full text-sm p-2 border border-slate-200 rounded-lg bg-white"
                                                value={profileForm.blood_group}
                                                onChange={e => setProfileForm({...profileForm, blood_group: e.target.value})}
                                            >
                                                <option value="">Select...</option>
                                                <option value="A+">A+</option>
                                                <option value="A-">A-</option>
                                                <option value="B+">B+</option>
                                                <option value="B-">B-</option>
                                                <option value="AB+">AB+</option>
                                                <option value="AB-">AB-</option>
                                                <option value="O+">O+</option>
                                                <option value="O-">O-</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-slate-700 mb-1">Medical History (Optional)</label>
                                        <textarea 
                                            rows={2} 
                                            className="w-full text-sm p-2 border border-slate-200 rounded-lg"
                                            placeholder="Prior conditions, allergies, etc."
                                            value={profileForm.medical_history}
                                            onChange={e => setProfileForm({...profileForm, medical_history: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-slate-700 mb-1">Home Address</label>
                                        <input 
                                            type="text" 
                                            className="w-full text-sm p-2 border border-slate-200 rounded-lg"
                                            placeholder="123 Main St, City, Zip"
                                            value={profileForm.address}
                                            onChange={e => setProfileForm({...profileForm, address: e.target.value})}
                                        />
                                    </div>
                                    <div className="flex justify-end gap-2 pt-2">
                                        <button 
                                            type="button" 
                                            onClick={() => setIsEditing(false)}
                                            className="px-4 py-2 text-xs font-medium text-slate-600 bg-slate-200 rounded-lg hover:bg-slate-300"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            type="submit" 
                                            className="px-4 py-2 text-xs font-medium text-white bg-primary rounded-lg hover:bg-primary-light flex items-center gap-1"
                                        >
                                            <Save className="w-3 h-3" /> Save
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="space-y-3">
                                    {profile ? (
                                        <div className="text-sm bg-white p-4 rounded-lg border border-slate-100 shadow-sm grid grid-cols-2 gap-y-3">
                                            <div>
                                                <span className="block text-xs text-slate-500">Date of Birth</span>
                                                <span className="font-medium text-slate-800">{new Date(profile.DOB).toLocaleDateString()}</span>
                                            </div>
                                            <div>
                                                <span className="block text-xs text-slate-500">Blood Group</span>
                                                <span className="font-medium text-slate-800">{profile.BLOOD_GROUP || 'Not specified'}</span>
                                            </div>
                                            <div className="col-span-2">
                                                <span className="block text-xs text-slate-500">Address</span>
                                                <span className="font-medium text-slate-800">{profile.ADDRESS || 'Not specified'}</span>
                                            </div>
                                            <div className="col-span-2">
                                                <span className="block text-xs text-slate-500">Medical History</span>
                                                <span className="font-medium text-slate-800">{profile.MEDICAL_HISTORY || 'None reported'}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-sm text-slate-500">Your profile is incomplete. Please update your information.</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
