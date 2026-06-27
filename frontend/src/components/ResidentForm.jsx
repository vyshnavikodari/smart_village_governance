import React, { useState } from 'react';
import axios from 'axios';
import NoticeBoard from './NoticeBoard';

const ResidentForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: 'password123',
        income: 0,
        property: {
            areaSqFt: 0,
            surveyNumber: 'VIL-' + Date.now()
        },
        vehicles: [],
        familyMembers: []
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const dataToSend = {
            ...formData,
            income: Number(formData.income),
            property: {
                ...formData.property,
                areaSqFt: Number(formData.property.areaSqFt)
            }
        };

        try {
            await axios.post('http://localhost:5000/api/admin/register', dataToSend);
            alert("Resident Registered Successfully!");
        } catch (err) {
            alert(`Server Error: ${err.response?.data.error || "Check Connection"}`);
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
                    letter-spacing: 1px;
                }

                /* MAIN CONTAINER */
                .container {
                    width: 100%;
                    min-height: 100vh;
                    padding: 30px;
                    display: flex;
                    gap: 30px;
                    justify-content: space-between;
                    background: linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)),
                                url('https://images.unsplash.com/photo-1581091012184-5c3f1c3d2f4d');
                    background-size: cover;
                    background-position: center;
                }

                /* LEFT FORM */
                .form-card {
                    flex: 2;
                    background: #ffffff;
                    padding: 25px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                }

                .title {
                    margin-bottom: 20px;
                    color: #1f4e79;
                    border-bottom: 2px solid #1f4e79;
                    padding-bottom: 5px;
                }

                .form {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }

                .form input {
                    padding: 10px;
                    border: 1px solid #ccc;
                    border-radius: 5px;
                    font-size: 14px;
                }

                .form input:focus {
                    border-color: #1f4e79;
                    outline: none;
                }

                .btn {
                    grid-column: span 2;
                    padding: 12px;
                    background: #1f4e79;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-weight: bold;
                    transition: 0.3s;
                }

                .btn:hover {
                    background: #163a5c;
                }

                /* RIGHT SIDE */
                .notice-section {
                    flex: 1;
                    background: #ffffff;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    max-height: fit-content;
                }

                /* RESPONSIVE */
                @media (max-width: 900px) {
                    .container {
                        flex-direction: column;
                    }

                    .form {
                        grid-template-columns: 1fr;
                    }

                    .btn {
                        grid-column: span 1;
                    }
                }
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">

                {/* FORM */}
                <div className="form-card">
                    <h2 className="title">Resident Registration</h2>

                    <form onSubmit={handleSubmit} className="form">
                        <input 
                            type="text" 
                            placeholder="Full Name"
                            onChange={e => setFormData({...formData, name: e.target.value})}
                            required
                        />

                        <input 
                            type="email" 
                            placeholder="Email Address"
                            onChange={e => setFormData({...formData, email: e.target.value})}
                            required
                        />

                        <input 
                            type="number" 
                            placeholder="Annual Income"
                            onChange={e => setFormData({...formData, income: e.target.value})}
                        />

                        <input 
                            type="number" 
                            placeholder="Land Area (sq ft)"
                            onChange={e => setFormData({
                                ...formData,
                                property: {
                                    ...formData.property,
                                    areaSqFt: e.target.value
                                }
                            })}
                        />

                        <button type="submit" className="btn">
                            Register Resident
                        </button>
                    </form>
                </div>

                {/* NOTICE BOARD */}
                <div className="notice-section">
                    <NoticeBoard />
                </div>

            </div>
        </>
    );
};

export default ResidentForm;