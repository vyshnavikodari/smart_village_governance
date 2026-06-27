import React, { useState } from 'react';
import axios from 'axios';

const GrievanceForm = () => {
    const [issue, setIssue] = useState({
        title: '',
        category: 'Water',
        description: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Retrieve the logged-in User ID from local storage
        const userId = localStorage.getItem('userId'); 

        const payload = {
            ...issue,
            userId: userId // Ensure the backend receives the owner of the complaint
        };

        try {
            // Pointing to your 'Smart' backend route
            const res = await axios.post('http://localhost:5000/api/admin/raise-issue', payload);
            
            // The smartPriority is returned from the AI service through your Express backend
            alert(`Complaint Filed! AI assigned: ${res.data.smartPriority} Priority`);

            setIssue({
                title: '',
                category: 'Water',
                description: ''
            });
        } catch (err) {
            console.error(err);
            alert("Failed to submit issue. Ensure Backend and AI Service are running.");
        }
    };

    return (
        <>
            <style>{`
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    font-family: 'Segoe UI', sans-serif;
                }

                body {
                    background: #eef3f8;
                }

                /* HEADER */
                .header {
                    width: 100%;
                    background: #1f4e79;
                    color: white;
                    padding: 15px 30px;
                    font-size: 20px;
                    font-weight: bold;
                }

                /* MAIN CONTAINER */
                .container {
                    width: 100%;
                    min-height: 100vh;
                    padding: 30px;
                    background: #f4f7fb;
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                }

                /* CARD */
                .card {
                    width: 100%;
                    max-width: 750px;
                    background: #fff;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
                }

                .title {
                    text-align: center;
                    margin-bottom: 20px;
                    color: #2c3e50;
                    font-weight: bold;
                }

                .ai-badge {
                    background: #e8f4fd;
                    color: #1f4e79;
                    padding: 8px;
                    border-radius: 5px;
                    font-size: 13px;
                    margin-bottom: 15px;
                    text-align: center;
                    border: 1px dashed #1f4e79;
                }
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">

                <div className="card">

                    <h3 className="title">
                        📢 Village Helpdesk - Raise Complaint
                    </h3>

                    <div className="ai-badge">
                        ✨ <strong>Smart System Active:</strong> Our AI will automatically categorize and prioritize your issue based on your description.
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
                    >

                        {/* TITLE */}
                        <input
                            type="text"
                            placeholder="Short Title (e.g. Broken Pipe)"
                            value={issue.title}
                            onChange={e =>
                                setIssue({ ...issue, title: e.target.value })
                            }
                            required
                            style={inputStyle}
                        />

                        {/* CATEGORY (User selection acts as a hint to the AI) */}
                        <select
                            value={issue.category}
                            onChange={e =>
                                setIssue({ ...issue, category: e.target.value })
                            }
                            style={inputStyle}
                        >
                            <option value="Water">Water Supply</option>
                            <option value="Electricity">Electricity</option>
                            <option value="Roads">Roads</option>
                            <option value="Health">Public Health</option>
                            <option value="Other">Other</option>
                        </select>

                        {/* DESCRIPTION */}
                        <textarea
                            placeholder="Describe the issue in detail (e.g., 'The water pipe near the main gate is leaking')..."
                            rows="4"
                            value={issue.description}
                            onChange={e =>
                                setIssue({ ...issue, description: e.target.value })
                            }
                            required
                            style={inputStyle}
                        />

                        <button type="submit" style={btnStyle}>
                            Submit Complaint
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
};

/* STYLE SYSTEM */
const inputStyle = {
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '16px',
    width: '100%'
};

const btnStyle = {
    background: '#2c3e50',
    color: 'white',
    padding: '12px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s opacity'
};

export default GrievanceForm;