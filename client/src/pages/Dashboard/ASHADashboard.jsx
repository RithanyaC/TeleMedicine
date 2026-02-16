import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Stethoscope, Activity, Siren, Users, Calendar, ArrowLeft, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import ActionGrid from '../../components/dashboard/ActionGrid';
import { saveOfflineData, getOfflineData, clearOfflineData, OFFLINE_PATIENTS_KEY } from '../../utils/offlineStorage';

const ASHADashboard = () => {
    const navigate = useNavigate();
    const [isOffline, setIsOffline] = useState(!navigator.onLine);
    const [pendingSync, setPendingSync] = useState(0);

    useEffect(() => {
        const handleOnline = () => setIsOffline(false);
        const handleOffline = () => setIsOffline(true);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        checkPendingData();

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const checkPendingData = async () => {
        const data = await getOfflineData(OFFLINE_PATIENTS_KEY);
        setPendingSync(data.length);
    };

    const handleSync = async () => {
        const offlinePatients = await getOfflineData(OFFLINE_PATIENTS_KEY);
        if (offlinePatients.length === 0) return;

        if (!window.confirm(`Sync ${offlinePatients.length} offline records to server?`)) return;

        // Mock Sync Process
        try {
            // In real app: await Promise.all(offlinePatients.map(p => api.post('/register', p)));
            alert(`Successfully synced ${offlinePatients.length} records to the server!`);
            await clearOfflineData(OFFLINE_PATIENTS_KEY);
            checkPendingData();
        } catch (err) {
            alert('Sync failed. Try again.');
        }
    };

    const handleRegister = async () => {
        // Simple mock form for demonstration
        const name = prompt("Enter Patient Name:");
        if (!name) return;
        const village = prompt("Enter Village:");

        const patientData = { name, village, timestamp: Date.now() };

        if (isOffline) {
            await saveOfflineData(OFFLINE_PATIENTS_KEY, patientData);
            alert("⚠️ Offline: Data saved locally. Sync when online.");
            checkPendingData();
        } else {
            // Online flow -> navigate to full form or call API
            // navigate('/auth/register'); 
            alert(`✅ Online: Registering ${name} directly to server...`);
        }
    };

    const actions = [
        {
            label: 'Register Patient',
            icon: <UserPlus size={32} />,
            onClick: handleRegister
        },
        {
            label: 'Symptom Check',
            icon: <Stethoscope size={32} />,
            onClick: () => alert('Open Symptom Checker')
        },
        {
            label: 'Upload Vitals',
            icon: <Activity size={32} />,
            onClick: () => alert('Open Vitals Form')
        },
        {
            label: 'Emergency',
            icon: <Siren size={32} />,
            color: 'var(--error-color)',
            onClick: () => alert('Trigger Emergency Protocol')
        }
    ];

    return (
        <div style={{ padding: '16px', maxWidth: '480px', margin: '0 auto', minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
            {/* Header */}
            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <button className="btn btn-outline" style={{ width: 'auto', padding: '8px' }} onClick={() => navigate('/')}>
                    <ArrowLeft size={20} />
                </button>
                <div style={{ textAlign: 'right' }}>
                    <h2 style={{ fontSize: '20px', color: 'var(--primary-color)' }}>Hello, Sunita</h2>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Village: Kotla, Nabha</p>
                </div>
            </header>

            {/* Offline Status Bar */}
            <div style={{
                backgroundColor: isOffline ? '#ffebee' : '#e8f5e9',
                color: isOffline ? '#c62828' : '#2e7d32',
                padding: '8px 16px', borderRadius: '8px', marginBottom: '24px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '500'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {isOffline ? <WifiOff size={18} /> : <Wifi size={18} />}
                    {isOffline ? 'You are Offline' : 'You are Online'}
                </div>
                {!isOffline && pendingSync > 0 && (
                    <button onClick={handleSync} style={{
                        backgroundColor: '#2e7d32', color: 'white', border: 'none',
                        borderRadius: '4px', padding: '4px 8px', fontSize: '12px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '4px'
                    }}>
                        <RefreshCw size={12} /> Sync ({pendingSync})
                    </button>
                )}
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                <div className="card" style={{ flex: 1, padding: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Users size={20} color="var(--primary-color)" />
                    <div>
                        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>42</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Families</div>
                    </div>
                </div>
                <div className="card" style={{ flex: 1, padding: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Calendar size={20} color="var(--accent-color)" />
                    <div>
                        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>5</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Visits Due</div>
                    </div>
                </div>
            </div>

            <h3 className="mb-4" style={{ color: 'var(--text-main)' }}>Quick Actions</h3>
            <ActionGrid actions={actions} />

            <h3 className="mb-4" style={{ color: 'var(--text-main)' }}>Today's Tasks</h3>
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #eee' }}>
                    <div>
                        <div style={{ fontWeight: '600' }}>Polio Vaccination</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Ravi's Family (House #4)</div>
                    </div>
                    <button className="btn btn-outline" style={{ width: 'auto', padding: '4px 8px', fontSize: '12px' }}>Done</button>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
                    <div>
                        <div style={{ fontWeight: '600' }}>BP Check</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Manjit Kaur (House #12)</div>
                    </div>
                    <button className="btn btn-outline" style={{ width: 'auto', padding: '4px 8px', fontSize: '12px' }}>Done</button>
                </div>
            </div>
        </div>
    );
};

export default ASHADashboard;
