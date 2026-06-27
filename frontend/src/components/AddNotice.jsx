import React, { useState } from 'react';
import axios from 'axios';

const AddNotice = () => {
    const [notice, setNotice] = useState({
        title: '',
        content: '',
        category: 'General'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/admin/add-notice', notice);
            alert("📢 Notice Published Successfully!");

            setNotice({
                title: '',
                content: '',
                category: 'General'
            });
        } catch (err) {
            alert("Error publishing notice: " + err.message);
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

                /* PAGE CARD (ONLY WRAP FORM AREA) */
                .page-card {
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

                /* KEEP YOUR FORM STYLING AS IT IS */
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">

                <div className="page-card">

                    <h3 className="title">
                        ✍️ Post New Announcement
                    </h3>

                    <form
                        onSubmit={handleSubmit}
                        style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
                    >

                        {/* TITLE */}
                        <div style={rowStyle}>
                            <div style={labelStyle}>Title</div>
                            <input
                                type="text"
                                placeholder="Notice Title (e.g., Vaccination Drive)"
                                value={notice.title}
                                onChange={e =>
                                    setNotice({ ...notice, title: e.target.value })
                                }
                                required
                                style={inputStyle}
                            />
                        </div>

                        {/* CATEGORY */}
                        <div style={rowStyle}>
                            <div style={labelStyle}>Category</div>
                            <select
                                value={notice.category}
                                onChange={e =>
                                    setNotice({ ...notice, category: e.target.value })
                                }
                                style={inputStyle}
                            >
                                <option value="General">General</option>
                                <option value="Health">Public Health</option>
                                <option value="Emergency">Emergency</option>
                                <option value="Event">Village Event</option>
                            </select>
                        </div>

                        {/* CONTENT */}
                        <div style={rowStyle}>
                            <div style={labelStyle}>Details</div>
                            <textarea
                                placeholder="Details of the announcement..."
                                rows="5"
                                value={notice.content}
                                onChange={e =>
                                    setNotice({ ...notice, content: e.target.value })
                                }
                                required
                                style={inputStyle}
                            />
                        </div>

                        <button type="submit" style={btnStyle}>
                            Publish to Noticeboard
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
};

/* YOUR ORIGINAL FORM STYLES (UNCHANGED) */
const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
};

const labelStyle = {
    width: '120px',
    fontWeight: 'bold',
    color: '#1f4e79',
    fontSize: '14px'
};

const inputStyle = {
    flex: 1,
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '16px'
};

const btnStyle = {
    background: '#2c3e50',
    color: 'white',
    padding: '12px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
};

export default AddNotice;