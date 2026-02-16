import React from 'react';
import { Video, Phone, MessageSquare, AlertCircle } from 'lucide-react';

const PatientListItem = ({ patient, onJoin }) => {
    const getSeverityColor = (level) => {
        switch (level) {
            case 'high': return 'var(--error-color)';
            case 'medium': return 'var(--accent-color)';
            default: return 'var(--primary-color)';
        }
    };

    const statusIcons = {
        video: <Video size={18} />,
        voice: <Phone size={18} />,
        chat: <MessageSquare size={18} />
    };

    return (
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                    width: '48px', height: '48px',
                    borderRadius: '50%',
                    backgroundColor: '#E0E0E0',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 'bold', color: '#757575'
                }}>
                    {patient.name.charAt(0)}
                </div>

                <div>
                    <h4 style={{ margin: 0 }}>{patient.name} <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 'normal' }}>({patient.age}y / {patient.gender})</span></h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                        <span style={{
                            fontSize: '12px',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            backgroundColor: '#f5f5f5',
                            border: `1px solid ${getSeverityColor(patient.severity)}`,
                            color: getSeverityColor(patient.severity),
                            display: 'flex', alignItems: 'center', gap: '4px'
                        }}>
                            {patient.severity === 'high' && <AlertCircle size={10} />}
                            {patient.symptom}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Waiting: {patient.waitTime} min</span>
                    </div>
                </div>
            </div>

            <button className="btn btn-primary" style={{ width: 'auto', padding: '8px 16px', fontSize: '14px' }} onClick={() => onJoin(patient.id)}>
                {statusIcons[patient.type]} Join
            </button>
        </div>
    );
};

export default PatientListItem;
