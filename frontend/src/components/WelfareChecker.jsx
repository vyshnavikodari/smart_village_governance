import React, { useState } from 'react';
import axios from 'axios';

const WelfareChecker = () => {
    const [email, setEmail] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const checkStatus = async () => {
        if (!email) return alert("Please enter an email");

        setLoading(true);
        try {
            const usersRes = await axios.get('http://localhost:5000/api/admin/all-residents');
            const targetUser = usersRes.data.find(
                u => u.email.toLowerCase() === email.toLowerCase()
            );

            if (!targetUser) {
                alert("Resident not found!");
                setLoading(false);
                return;
            }

            const res = await axios.get(
                `http://localhost:5000/api/admin/check-eligibility/${targetUser._id}`
            );

            setResult(res.data);
        } catch (err) {
            console.error(err);
            alert("Connection Error. Make sure backend is running.");
        }
        setLoading(false);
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

                .header {
                    width: 100%;
                    background: #1f4e79;
                    color: white;
                    padding: 15px 30px;
                    font-size: 20px;
                    font-weight: bold;
                }

                .container {
                    width: 100%;
                    min-height: 100vh;
                    padding: 30px;
                    background: #f4f7fb;
                }

                .title {
                    text-align: center;
                    color: #1f4e79;
                    margin-bottom: 20px;
                    font-size: 22px;
                    font-weight: bold;
                }

                .card {
                    background: #fff;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    margin-bottom: 20px;
                }

                .input-box {
                    display: flex;
                    gap: 10px;
                    margin-top: 15px;
                }

                input {
                    flex: 1;
                    padding: 12px;
                    border-radius: 6px;
                    border: 1px solid #ccc;
                    font-size: 14px;
                }

                button {
                    padding: 12px 20px;
                    background: #27ae60;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: bold;
                }

                button:disabled {
                    background: #95a5a6;
                    cursor: not-allowed;
                }

                .scheme-card {
                    padding: 15px;
                    border-left: 5px solid #27ae60;
                    background: #f9fef9;
                    margin-bottom: 15px;
                    border-radius: 6px;
                }

                .no-scheme {
                    padding: 20px;
                    background: #fff3cd;
                    border-left: 5px solid #ffc107;
                    border-radius: 6px;
                }
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">

                <div className="title">
                    🔍 Smart Welfare Eligibility Checker
                </div>

                {/* INPUT CARD */}
                <div className="card">

                    <p>
                        Enter a resident's email to cross-reference with National Scheme Database.
                    </p>

                    <div className="input-box">

                        <input
                            type="email"
                            placeholder="resident@email.com"
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <button onClick={checkStatus} disabled={loading}>
                            {loading ? 'Processing...' : 'Verify'}
                        </button>

                    </div>

                </div>

                {/* RESULT */}
                {result && (
                    <div className="card">

                        <h3 style={{ marginBottom: '15px', color: '#2c3e50' }}>
                            Resident: {result.name}
                        </h3>

                        {result.eligibleSchemes.length > 0 ? (
                            result.eligibleSchemes.map((s, index) => (
                                <div key={index} className="scheme-card">
                                    <strong style={{ color: '#27ae60', fontSize: '16px' }}>
                                        ✅ {s.name}
                                    </strong>
                                    <p style={{ marginTop: '8px' }}>
                                        <strong>Benefit:</strong> {s.benefit}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <div className="no-scheme">
                                ❌ No schemes matched. Resident income or land ownership exceeds thresholds.
                            </div>
                        )}

                    </div>
                )}

            </div>
        </>
    );
};

export default WelfareChecker;