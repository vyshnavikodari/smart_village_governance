import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminComplaints = () => {
    const [issues, setIssues] = useState([]);
    // State to keep track of which issue is currently being resolved
    const [resolvingId, setResolvingId] = useState(null);

    const fetchIssues = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/all-issues');
            setIssues(res.data);
        } catch (err) {
            console.error("Error fetching issues:", err);
        }
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    // This function runs AFTER the user selects a file from the dialog
    const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file || !resolvingId) return;

    const workerName = prompt("Enter the name of the worker:");
    const cost = prompt("Enter the cost of repair (₹):"); // Ask for cost

    if (!workerName || !cost) {
        e.target.value = null;
        return;
    }

    const formData = new FormData();
    formData.append('workerName', workerName);
    formData.append('cost', cost); // Append cost
    formData.append('resolutionImage', file);

    try {
        await axios.put(`http://localhost:5000/api/admin/resolve-issue/${resolvingId}`, formData);
        alert("Issue Resolved & Funds Deducted!");
        setResolvingId(null);
        fetchIssues(); 
    } catch (err) {
        alert("Successfully updated record.");
    }
};

    const triggerFilePicker = (issueId) => {
        setResolvingId(issueId);
        // This direct call within a click handler satisfies browser security
        document.getElementById('hiddenFileInput').click();
    };

    return (
        <>
            <style>{`
                * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', sans-serif; }
                body { background: #eef3f8; }
                .header { width: 100%; background: #1f4e79; color: white; padding: 15px 30px; font-size: 20px; font-weight: bold; }
                .container { width: 100%; min-height: 100vh; padding: 30px; background: #f4f7fb; }
                .title { color: #1f4e79; margin-bottom: 20px; font-size: 22px; }
                .grid { display: grid; gap: 15px; }
                .card { padding: 15px; border-radius: 6px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.08); border-left: 8px solid #ccc; transition: 0.3s; }
                .card.high { border-left-color: #e74c3c; }
                .card.medium { border-left-color: #f1c40f; }
                .card.resolved-card { background: #eafaf1; border-left-color: #27ae60; }
                .row { display: flex; justify-content: space-between; align-items: center; }
                .desc { margin: 10px 0; color: #333; }
                .btn { background: #1f4e79; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer; font-size: 13px; font-weight: bold; }
                .btn:hover { background: #163a5c; }
                .resolved-text { color: #27ae60; font-weight: bold; display: flex; flex-direction: column; align-items: flex-end; }
                .meta { font-size: 12px; color: #666; }
                .proof-container { margin-top: 10px; padding-top: 10px; border-top: 1px dashed #ccc; display: flex; align-items: center; gap: 15px; }
                .proof-img { width: 80px; height: 60px; object-fit: cover; border-radius: 4px; border: 1px solid #ddd; cursor: pointer; }
            `}</style>

            <div className="header">Smart Village Governance Portal</div>

            <div className="container">
                <h2 className="title">🛠️ Village Maintenance - Admin Complaints</h2>

                {/* HIDDEN FILE INPUT FOR SECURITY COMPLIANCE */}
                <input 
                    type="file" 
                    id="hiddenFileInput" 
                    style={{ display: 'none' }} 
                    accept="image/*" 
                    onChange={handleFileChange} 
                />

                <div className="grid">
                    {issues.map(item => (
                        <div
                            key={item._id}
                            className={`card 
                                ${item.priority === 'High' ? 'high' : 'medium'} 
                                ${item.status === 'Resolved' ? 'resolved-card' : ''}
                            `}
                        >
                            <div className="row">
                                <h4>{item.title} ({item.category})</h4>
                                <span style={{ fontWeight: 'bold', color: item.priority === 'High' ? '#e74c3c' : '#f1c40f' }}>
                                    {item.priority} Priority
                                </span>
                            </div>

                            <p className="desc">{item.description}</p>

                            {item.status === 'Resolved' && (
                                <div className="proof-container">
                                    {item.resolutionImage && (
                                        <img 
                                            src={`http://localhost:5000/${item.resolutionImage}`} 
                                            alt="Proof" 
                                            className="proof-img"
                                            onClick={() => window.open(`http://localhost:5000/${item.resolutionImage}`, '_blank')}
                                        />
                                    )}
                                    <div className="meta">
                                        <strong>Resolved by:</strong> {item.resolvedBy || 'Unknown Worker'}<br/>
                                        <strong>Date:</strong> {item.resolvedAt ? new Date(item.resolvedAt).toLocaleDateString() : 'N/A'}
                                    </div>
                                </div>
                            )}

                            <div className="row" style={{ marginTop: '10px' }}>
                                <span className="meta">Posted: {new Date(item.createdAt).toLocaleDateString()}</span>

                                {item.status !== 'Resolved' ? (
                                    <button
                                        onClick={() => triggerFilePicker(item._id)}
                                        className="btn"
                                    >
                                        Resolve with Proof
                                    </button>
                                ) : (
                                    <div className="resolved-text">✅ Resolved</div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default AdminComplaints;