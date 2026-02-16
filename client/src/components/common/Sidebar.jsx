import React from 'react';
import { Home, Users, Calendar, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            width: '80px',
            height: '100vh',
            backgroundColor: 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '24px 0',
            boxShadow: 'var(--shadow-sm)',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <div style={{ marginBottom: '48px', color: 'var(--primary-color)' }}>
                <Home size={32} />
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '32px', flex: 1 }}>
                <div style={{ color: 'var(--primary-color)', cursor: 'pointer' }}><Users size={28} /></div>
                <div style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}><Calendar size={28} /></div>
                <div style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}><Settings size={28} /></div>
            </nav>

            <div style={{ color: 'var(--error-color)', cursor: 'pointer' }} onClick={() => navigate('/')}>
                <LogOut size={28} />
            </div>
        </div>
    );
};

export default Sidebar;
