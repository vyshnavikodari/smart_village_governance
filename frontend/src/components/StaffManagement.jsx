import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StaffManagement = () => {
    const [staff, setStaff] = useState([]);
    const [newStaff, setNewStaff] = useState({ name: '', role: 'Sanitation', phone: '' });

    const fetchStaff = async () => {
        const res = await axios.get('http://localhost:5000/api/admin/all-staff');
        setStaff(res.data);
    };

    const addStaff = async () => {
        await axios.post('http://localhost:5000/api/admin/add-staff', newStaff);
        alert("Staff added!");
        fetchStaff();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h3>👷 Village Staff Registry</h3>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input placeholder="Name" onChange={e => setNewStaff({...newStaff, name: e.target.value})} />
                <select onChange={e => setNewStaff({...newStaff, role: e.target.value})}>
                    <option value="Sanitation">Sanitation</option>
                    <option value="Electrician">Electrician</option>
                    <option value="Plumber">Plumber</option>
                </select>
                <input placeholder="Phone" onChange={e => setNewStaff({...newStaff, phone: e.target.value})} />
                <button onClick={addStaff} style={{ background: '#27ae60', color: 'white' }}>Add Staff</button>
            </div>
            
            <ul>
                {staff.map(s => <li key={s._id}>{s.name} - <strong>{s.role}</strong> ({s.phone})</li>)}
            </ul>
        </div>
    );
};

export default StaffManagement;yeah