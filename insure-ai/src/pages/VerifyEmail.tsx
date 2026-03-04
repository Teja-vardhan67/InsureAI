import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Shield, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

export const VerifyEmail: React.FC = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (!token) {
            setStatus('error');
            setMessage('No verification token provided.');
            return;
        }

        const verify = async () => {
            try {
                const response = await fetch('/api/auth/verify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ token })
                });

                const data = await response.json();

                if (response.ok) {
                    setStatus('success');
                    setMessage(data.message);
                } else {
                    setStatus('error');
                    setMessage(data.message || 'Verification failed.');
                }
            } catch (err) {
                setStatus('error');
                setMessage('An error occurred during verification.');
            }
        };

        verify();
    }, [token]);

    return (
        <div className="min-h-screen pt-20 pb-12 flex items-center justify-center bg-slate-50 px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 text-center p-8">
                <Shield className="w-16 h-16 text-accent mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Email Verification</h2>

                {status === 'loading' && (
                    <div className="animate-pulse flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-slate-200 border-t-accent rounded-full animate-spin mb-4"></div>
                        <p className="text-slate-600">Verifying your email address...</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="flex flex-col items-center">
                        <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                        <p className="text-slate-700 mb-6">{message}</p>
                        <Link to="/login" className="btn btn-primary bg-primary text-white py-3 px-6 rounded-xl hover:bg-primary-light transition-all flex items-center justify-center gap-2">
                            Proceed to Login <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex flex-col items-center">
                        <XCircle className="w-16 h-16 text-red-500 mb-4" />
                        <p className="text-red-600 mb-6">{message}</p>
                        <Link to="/login" className="text-accent hover:text-accent-hover font-medium">
                            Return to Login
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};
