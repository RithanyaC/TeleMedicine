import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pill, Plus, AlertCircle, Search, LogOut, ShoppingCart, Repeat } from 'lucide-react';

const PharmacyDashboard = () => {
    const navigate = useNavigate();
    const [medicines, setMedicines] = useState([]);
    const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' or 'dispense'
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    // Inventory Form State
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '', genericName: '', batchNumber: '', stock: '', price: ''
    });

    useEffect(() => {
        fetchMedicines();
    }, []);

    const fetchMedicines = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/medicines');
            if (res.ok) {
                const data = await res.json();
                setMedicines(data);
            }
        } catch (err) {
            console.error("Failed to fetch medicines");
        }
    };

    const handleSearch = async (query) => {
        setSearchQuery(query);
        if (query.length < 2) {
            setSearchResults([]);
            return;
        }
        try {
            const res = await fetch(`http://localhost:5000/api/medicines/search?query=${query}`);
            const data = await res.json();
            setSearchResults(data);
        } catch (err) {
            console.error("Search failed");
        }
    };

    const handleDispense = async (medicine) => {
        if (medicine.stock <= 0) {
            // AI Substitution Logic
            const substitute = medicines.find(m =>
                m.genericName === medicine.genericName &&
                m._id !== medicine._id &&
                m.stock > 0
            );

            if (substitute) {
                if (window.confirm(`⚠️ ${medicine.name} is Out of Stock.\n\n🤖 AI Suggestion: Substitute with '${substitute.name}' (${substitute.stock} in stock)?`)) {
                    // Proceed with substitute
                    handleDispense(substitute);
                }
            } else {
                alert(`No stock for ${medicine.name} and no substitutes found.`);
            }
            return;
        }

        if (window.confirm(`Dispense 1 Unit of ${medicine.name} (₹${medicine.price})?`)) {
            try {
                await fetch(`http://localhost:5000/api/medicines/${medicine._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ stock: medicine.stock - 1 })
                });
                alert("Dispensed Successfully!");
                fetchMedicines();
                setSearchResults([]); // Clear search logic or refresh it
                setSearchQuery('');
            } catch (err) {
                alert("Transaction Failed");
            }
        }
    };

    const handleAddMedicine = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/medicines', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                alert("Medicine Added!");
                setShowAddForm(false);
                setFormData({ name: '', genericName: '', batchNumber: '', stock: '', price: '' });
                fetchMedicines();
            } else {
                alert("Failed to add medicine");
            }
        } catch (err) {
            alert("Error connecting to server");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', backgroundColor: '#e8eaf6', padding: '16px', borderRadius: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '8px', borderRadius: '50%' }}>
                        <Pill size={32} />
                    </div>
                    <div>
                        <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>Sanjivani Pharmacy</h2>
                        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>AI-Powered Inventory</p>
                    </div>
                </div>
                <button className="btn btn-outline" style={{ width: 'auto', padding: '8px' }} onClick={handleLogout}>
                    <LogOut size={20} />
                </button>
            </header>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', borderBottom: '1px solid #ddd' }}>
                <button
                    onClick={() => setActiveTab('inventory')}
                    style={{
                        padding: '12px 24px',
                        borderBottom: activeTab === 'inventory' ? '3px solid var(--primary-color)' : 'none',
                        fontWeight: 'bold',
                        color: activeTab === 'inventory' ? 'var(--primary-color)' : '#666',
                        background: 'none', cursor: 'pointer'
                    }}
                >
                    Inventory
                </button>
                <button
                    onClick={() => setActiveTab('dispense')}
                    style={{
                        padding: '12px 24px',
                        borderBottom: activeTab === 'dispense' ? '3px solid var(--primary-color)' : 'none',
                        fontWeight: 'bold',
                        color: activeTab === 'dispense' ? 'var(--primary-color)' : '#666',
                        background: 'none', cursor: 'pointer'
                    }}
                >
                    Dispense & AI Subst.
                </button>
            </div>

            {activeTab === 'inventory' ? (
                <>
                    {/* Stats */}
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                        <div className="card" style={{ flex: 1, textAlign: 'center', backgroundColor: '#e0f2f1' }}>
                            <h3>{medicines.length}</h3>
                            <p>Total Medicines</p>
                        </div>
                        <div className="card" style={{ flex: 1, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                            <h3>{medicines.filter(m => m.stock < 10).length}</h3>
                            <p>Low Stock Alerts</p>
                        </div>
                    </div>

                    <button className="btn btn-primary mb-4" onClick={() => setShowAddForm(!showAddForm)}>
                        <Plus size={20} style={{ marginRight: '8px' }} /> Add New Medicine
                    </button>

                    {showAddForm && (
                        <div className="card mb-4" style={{ border: '2px solid var(--primary-color)' }}>
                            <h3 className="mb-2">Add New Stock</h3>
                            <form onSubmit={handleAddMedicine} style={{ display: 'grid', gap: '12px' }}>
                                <input name="name" placeholder="Medicine Name (e.g. Crocin)" value={formData.name} onChange={handleChange} required style={{ padding: '8px' }} />
                                <input name="genericName" placeholder="Generic Name (e.g. Paracetamol)" value={formData.genericName} onChange={handleChange} style={{ padding: '8px' }} />
                                <input name="batchNumber" placeholder="Batch Number" value={formData.batchNumber} onChange={handleChange} style={{ padding: '8px' }} />
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <input name="stock" type="number" placeholder="Stock Qty" value={formData.stock} onChange={handleChange} required style={{ padding: '8px', flex: 1 }} />
                                    <input name="price" type="number" placeholder="Price (₹)" value={formData.price} onChange={handleChange} style={{ padding: '8px', flex: 1 }} />
                                </div>
                                <button type="submit" className="btn btn-primary">Save to Inventory</button>
                            </form>
                        </div>
                    )}

                    {/* Inventory List */}
                    <div className="card">
                        {medicines.length === 0 ? <p>No medicines in stock.</p> : (
                            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid #eee' }}>
                                        <th style={{ padding: '8px' }}>Name</th>
                                        <th style={{ padding: '8px' }}>Generic</th>
                                        <th style={{ padding: '8px' }}>Stock</th>
                                        <th style={{ padding: '8px' }}>Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {medicines.map(med => (
                                        <tr key={med._id} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '8px', fontWeight: '500' }}>{med.name}</td>
                                            <td style={{ padding: '8px', color: '#666' }}>{med.genericName}</td>
                                            <td style={{ padding: '8px', color: med.stock < 10 ? 'red' : 'green', fontWeight: 'bold' }}>
                                                {med.stock} {med.stock < 10 && <AlertCircle size={12} color="red" />}
                                            </td>
                                            <td style={{ padding: '8px' }}>₹{med.price}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </>
            ) : (
                <div className="card">
                    <h3>Dispense Counter</h3>
                    <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>Search for medicines to dispense. AI will suggest substitutes if out of stock.</p>

                    <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                        <input
                            type="text"
                            placeholder="Search medicine (e.g. Crocin)..."
                            value={searchQuery}
                            onChange={(e) => handleSearch(e.target.value)}
                            style={{ flex: 1, padding: '12px', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                        <button className="btn btn-primary"><Search /></button>
                    </div>

                    {searchResults.length > 0 && (
                        <div>
                            {searchResults.map(med => (
                                <div key={med._id} style={{
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                    padding: '16px', borderBottom: '1px solid #eee'
                                }}>
                                    <div>
                                        <h4 style={{ margin: 0 }}>{med.name}</h4>
                                        <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Generic: {med.genericName}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: 'bold', color: med.stock > 0 ? 'green' : 'red' }}>
                                            {med.stock > 0 ? `${med.stock} Units` : 'Out of Stock'}
                                        </div>
                                        <div style={{ fontSize: '14px' }}>₹{med.price}</div>
                                    </div>
                                    <button
                                        className="btn btn-accent"
                                        style={{ width: 'auto', marginLeft: '16px' }}
                                        onClick={() => handleDispense(med)}
                                    >
                                        {med.stock > 0 ? 'Dispense' : 'Check Subst.'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PharmacyDashboard;
