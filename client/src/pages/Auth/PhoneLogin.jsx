import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Phone, AlertCircle } from 'lucide-react';

const PhoneLogin = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const role = searchParams.get('role') || 'patient';
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone })
            });

            const data = await response.json();

            if (response.ok) {
                // Mock OTP Verification Step Integration (Skipping UI, auto-verifying)
                alert(`OTP sent to ${phone}. Auto-verifying... Login Successful!`);

                // Store User Data
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));

                // Redirect based on role
                // Redirect based on role
                if (data.user.role === 'doctor') navigate('/dashboard/doctor');
                else if (data.user.role === 'asha') navigate('/dashboard/asha');
                else if (data.user.role === 'pharmacy') navigate('/dashboard/pharmacy');
                else navigate('/dashboard/patient'); // Needs to be created, or send to Doctor's queue request page
            } else {
                setError(data.error || 'Login failed');
            }
        } catch (err) {
            setError('Connection refused. Is backend running?');
        }
    };

    return (
        <div className="container">
            <h2 className="mb-4" style={{ color: 'var(--primary-color)' }}>Login</h2>
            <div className="card">
                <p className="mb-2" style={{ fontWeight: '600' }}>Enter Mobile Number</p>
                <p className="mb-4" style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    We will send you a verification code
                </p>

                {error && (
                    <div style={{ backgroundColor: '#ffebee', color: '#c62828', padding: '12px', borderRadius: '8px', marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'center', fontSize: '14px' }}>
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '2px solid #ddd', borderRadius: '8px', padding: '12px', marginBottom: '24px' }}>
                        <span style={{ fontSize: '20px', fontWeight: 'bold', marginRight: '12px', color: '#555' }}>+91</span>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="98765 43210"
                            style={{ border: 'none', fontSize: '20px', width: '100%', outline: 'none' }}
                            maxLength={10}
                            autoFocus
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Send OTP <ArrowRight size={24} />
                    </button>
                </form>
            </div>

            <button className="btn btn-outline mt-4" onClick={() => navigate(-1)}>
                Back
            </button>

            <div style={{ textAlign: 'center', marginTop: '24px' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Don't have an account?</p>
                <button
                    className="btn btn-accent"
                    style={{ marginTop: '8px' }}
                    onClick={() => navigate('/auth/register')}
                >
                    Register New Patient
                </button>
            </div>
        </div>
    );
};

export default PhoneLogin;
