import React, { useEffect, useState } from 'react';
import axios from 'axios';

const NoticeBoard = () => {
    const [notices, setNotices] = useState([]);

    useEffect(() => {
        const fetchNotices = async () => {
            const res = await axios.get('http://localhost:5000/api/admin/public-notices');
            setNotices(res.data);
        };
        fetchNotices();
    }, []);

    return (
        <div style={{ padding: '15px', background: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
            <h3 style={{ color: '#2c3e50', borderBottom: '2px solid #3498db' }}>🔔 Village Announcements</h3>
            <div style={{ maxHeight: '300px', overflowY: 'auto', marginTop: '10px' }}>
                {notices.length > 0 ? notices.map(n => (
                    <div key={n._id} style={{ padding: '10px', borderBottom: '1px solid #eee', marginBottom: '5px' }}>
                        <span style={{ fontSize: '12px', color: '#7f8c8d' }}>{new Date(n.createdAt).toLocaleDateString()}</span>
                        <h4 style={{ margin: '5px 0', color: n.category === 'Emergency' ? 'red' : '#2c3e50' }}>{n.title}</h4>
                        <p style={{ margin: 0, fontSize: '14px' }}>{n.content}</p>
                    </div>
                )) : <p>No new announcements.</p>}
            </div>
        </div>
    );
};

export default NoticeBoard;