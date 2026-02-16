import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Video, Clock, FileText, User, LogOut } from 'lucide-react';

const PatientDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Load User
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/auth/login');
            return;
        }
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        // Fetch Real History
        fetch(`http://localhost:5000/api/consultations/history/${parsedUser._id}`)
            .then(res => res.json())
            .then(data => {
                const formatted = data.map(c => ({
                    id: c._id,
                    doctor: c.doctorId ? c.doctorId.profile.name : 'Pending Assignment',
                    date: new Date(c.createdAt).toLocaleDateString(),
                    status: c.status
                }));
                setHistory(formatted);
            })
            .catch(err => console.error("Failed to load history"));
    }, [navigate]);

    const requestConsultation = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/consultations/request', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    patientId: user._id,
                    symptoms: ['General Checkup'], // Hardcoded for demo
                    severity: 'low'
                })
            });

            if (response.ok) {
                alert('Doctor requested! Please wait.');
                // Refresh History
                window.location.reload();
            } else {
                alert('Failed to request doctor.');
            }
        } catch (err) {
            alert('Error connecting to server.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                    <h2 style={{ color: 'var(--primary-color)' }}>Namaste, {user.name}</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Village: {user.village || 'Nabha'}</p>
                </div>
                <button className="btn btn-outline" style={{ width: 'auto', padding: '8px' }} onClick={handleLogout}>
                    <LogOut size={20} />
                </button>
            </header>

            {/* Main Action */}
            <div className="card" style={{ textAlign: 'center', padding: '32px', marginBottom: '24px', backgroundColor: '#e0f2f1' }}>
                <div style={{ margin: '0 auto 16px', color: 'var(--primary-color)' }}>
                    <Video size={64} />
                </div>
                <h3 className="mb-2">Need a Doctor?</h3>
                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>Connect with a specialist now.</p>

                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                    <button
                        className="btn btn-outline"
                        onClick={() => navigate('/consultation/symptom-checker')}
                    >
                        Check Symptoms First
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={requestConsultation}
                        disabled={loading}
                    >
                        {loading ? 'Connecting...' : 'Talk to Doctor Now'}
                    </button>
                </div>
            </div>

            {/* History */}
            <h3 className="mb-4" style={{ color: 'var(--text-main)' }}>Your Visits</h3>
            <div>
                {history.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No past visits.</p>
                ) : (
                    history.map(visit => (
                        <div key={visit.id} className="card" style={{ display: 'flex', alignItems: 'center', padding: '16px', marginBottom: '12px' }}>
                            <div style={{ marginRight: '16px', color: 'var(--primary-color)' }}><FileText size={24} /></div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: '600' }}>{visit.doctor}</div>
                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{visit.date}</div>
                            </div>
                            <div style={{
                                fontSize: '12px',
                                padding: '4px 8px',
                                borderRadius: '12px',
                                backgroundColor: visit.status === 'Waiting' ? '#fff3e0' : '#e8f5e9',
                                color: visit.status === 'Waiting' ? 'var(--accent-color)' : 'var(--primary-color)'
                            }}>
                                {visit.status}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default PatientDashboard;
