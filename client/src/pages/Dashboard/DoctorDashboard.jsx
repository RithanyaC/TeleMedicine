import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import StatCard from '../../components/dashboard/StatCard';
import PatientListItem from '../../components/dashboard/PatientListItem';
import { Users, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const DoctorDashboard = () => {
    const [stats, setStats] = useState([
        { title: 'Waiting Queue', value: '0', icon: Users, color: 'var(--primary-color)' },
        { title: 'Avg Wait Time', value: '-', icon: Clock, color: 'var(--accent-color)' },
        { title: 'Completed', value: '0', icon: CheckCircle, color: '#4CAF50' },
        { title: 'High Priority', value: '0', icon: AlertTriangle, color: 'var(--error-color)' }
    ]);
    const [patients, setPatients] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) return;

        // Fetch Stats
        fetch(`http://localhost:5000/api/consultations/stats/doctor/${user._id}`)
            .then(res => res.json())
            .then(data => {
                setStats([
                    { title: 'Waiting Queue', value: data.waiting, icon: Users, color: 'var(--primary-color)' },
                    { title: 'Avg Wait Time', value: data.avgWait, icon: Clock, color: 'var(--accent-color)' },
                    { title: 'Completed', value: data.completed, icon: CheckCircle, color: '#4CAF50' },
                    { title: 'High Priority', value: data.highPriority, icon: AlertTriangle, color: 'var(--error-color)' }
                ]);
            });

        // Fetch Queue
        fetch(`http://localhost:5000/api/consultations/queue?doctorId=${user._id}`)
            .then(res => res.json())
            .then(data => {
                setPatients(data.map(p => ({
                    id: p._id,
                    name: p.patientId?.profile?.name || 'Unknown',
                    age: p.patientId?.profile?.age || '-',
                    gender: p.patientId?.profile?.gender || '-',
                    symptom: p.symptoms[0] || 'General',
                    severity: p.severity,
                    type: 'video', // Default for now
                    waitTime: 5 // Mock for now
                })));
            });
    }, []);

    const handleJoin = (id) => {
        navigate(`/consultation/${id}/video`);
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
            <Sidebar />

            <main style={{ marginLeft: '80px', flex: 1, padding: '32px' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                    <div>
                        <h1 style={{ color: 'var(--primary-color)', fontSize: '28px' }}>Dr. Aman's Dashboard</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Nabha Community Health Center • Online</p>
                    </div>
                    <button className="btn btn-primary" style={{ width: 'auto' }}>Go Offline</button>
                </header>

                {/* Stats Grid */}
                <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                    {stats.map((stat, index) => (
                        <StatCard key={index} {...stat} />
                    ))}
                </section>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                    {/* Patient Queue */}
                    <section>
                        <h3 style={{ marginBottom: '16px', color: 'var(--text-main)' }}>Patient Queue (Live)</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {patients.map(patient => (
                                <PatientListItem key={patient.id} patient={patient} onJoin={handleJoin} />
                            ))}
                        </div>
                    </section>

                    {/* Quick Actions / Notifications */}
                    <aside>
                        <h3 style={{ marginBottom: '16px', color: 'var(--text-main)' }}>Notifications</h3>
                        <div className="card">
                            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                <strong>Admin:</strong> New batch of insulin arriving at Pharmacy tomorrow.
                            </p>
                            <div style={{ height: '1px', backgroundColor: '#eee', margin: '12px 0' }}></div>
                            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                <strong>System:</strong> Sync completed at 10:00 AM.
                            </p>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default DoctorDashboard;
