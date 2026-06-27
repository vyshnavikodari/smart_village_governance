import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageFunds = () => {
    const [fundData, setFundData] = useState({ purpose: '', source: '', totalAllocated: '', spent: '', status: 'Planned' });
    const [allFunds, setAllFunds] = useState([]);

    const fetchFunds = async () => {
        const res = await axios.get('http://localhost:5000/api/admin/all-funds');
        setAllFunds(res.data);
    };

    useEffect(() => { fetchFunds(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:5000/api/admin/add-fund', fundData);
        alert("Fund Added!");
        fetchFunds();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h3>💰 Manage Village Funds</h3>
            <form onSubmit={handleSubmit} style={formStyle}>
                <input placeholder="Purpose (e.g. Solar Lights)" onChange={e => setFundData({...fundData, purpose: e.target.value})} />
                <input placeholder="Source (e.g. Central Govt)" onChange={e => setFundData({...fundData, source: e.target.value})} />
                <input type="number" placeholder="Total Allocated" onChange={e => setFundData({...fundData, totalAllocated: e.target.value})} />
                <input type="number" placeholder="Spent Amount" onChange={e => setFundData({...fundData, spent: e.target.value})} />
                <select onChange={e => setFundData({...fundData, status: e.target.value})}>
                    <option value="Planned">Planned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
                <button type="submit">Add Project</button>
            </form>
        </div>
    );
};

const formStyle = { display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', marginBottom: '30px' };

export default ManageFunds;