import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, ArrowRight, User } from 'lucide-react';

const RegisterPatient = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        age: '',
        gender: 'Male',
        village: '',
        language: 'en'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, role: 'patient' })
            });

            const data = await response.json();
            if (response.ok) {
                alert('Registration Successful! Please Login.');
                navigate('/auth/login');
            } else {
                alert(data.error);
            }
        } catch (error) {
            alert('Error connecting to server');
        }
    };

    return (
        <div className="container">
            <header style={{ marginBottom: '24px', textAlign: 'center' }}>
                <div style={{ margin: '0 auto 16px', color: 'var(--primary-color)' }}><UserPlus size={48} /></div>
                <h2 style={{ color: 'var(--primary-color)' }}>New Patient Registration</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Enter details to create a lifetime health ID</p>
            </header>

            <div className="card">
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Full Name</label>
                        <input
                            name="name" required
                            value={formData.name} onChange={handleChange}
                            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
                            placeholder="e.g. Ram Singh"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Mobile Number</label>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '8px', padding: '0 12px' }}>
                            <span>+91</span>
                            <input
                                name="phone" required
                                value={formData.phone} onChange={handleChange}
                                style={{ width: '100%', padding: '12px', border: 'none', fontSize: '16px', outline: 'none' }}
                                placeholder="9876543210" maxLength={10}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Age</label>
                            <input
                                name="age" type="number" required
                                value={formData.age} onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
                                placeholder="Yrs"
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Gender</label>
                            <select
                                name="gender"
                                value={formData.gender} onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', backgroundColor: 'white' }}
                            >
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Village Name</label>
                        <input
                            name="village" required
                            value={formData.village} onChange={handleChange}
                            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
                            placeholder="e.g. Kotla"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '16px' }}>
                        Create Health ID <ArrowRight size={20} />
                    </button>
                </form>
            </div>

            <p className="text-center mt-4">
                Already registered? <span style={{ color: 'var(--primary-color)', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => navigate('/auth/login')}>Login here</span>
            </p>
        </div>
    );
};

export default RegisterPatient;
