import React from 'react';

const ActionGrid = ({ actions }) => {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '16px',
            marginBottom: '24px'
        }}>
            {actions.map((action, index) => (
                <button
                    key={index}
                    className="card"
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '24px',
                        border: 'none',
                        cursor: 'pointer',
                        backgroundColor: action.color ? action.color : 'white',
                        color: action.color ? 'white' : 'var(--text-main)',
                        gap: '12px',
                        minHeight: '140px'
                    }}
                    onClick={action.onClick}
                >
                    <div style={{
                        padding: '12px',
                        borderRadius: '50%',
                        backgroundColor: action.color ? 'rgba(255,255,255,0.2)' : 'var(--bg-color)',
                        color: action.color ? 'white' : 'var(--primary-color)'
                    }}>
                        {action.icon}
                    </div>
                    <span style={{ fontSize: '16px', fontWeight: '600' }}>{action.label}</span>
                </button>
            ))}
        </div>
    );
};

export default ActionGrid;
