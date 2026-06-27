import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TaxDashboard = () => {
    const [residents, setResidents] = useState([]);

    const fetchResidents = async () => {
        const res = await axios.get('http://localhost:5000/api/admin/all-residents');
        setResidents(res.data);
    };

    useEffect(() => {
        fetchResidents();
    }, []);

    const handleCollection = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/update-tax/${id}`);
            alert("Payment Recorded!");
            fetchResidents();
        } catch (err) {
            alert("Update failed");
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

                /* CONTAINER */
                .container {
                    width: 100%;
                    min-height: 100vh;
                    padding: 30px;
                    background: #f4f7fb;
                }

                .title {
                    color: #1f4e79;
                    margin-bottom: 20px;
                    font-size: 22px;
                    font-weight: bold;
                }

                /* TABLE WRAPPER */
                .table-card {
                    background: #fff;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    overflow-x: auto;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    min-width: 600px;
                }

                thead {
                    background: #1f4e79;
                    color: white;
                }

                th, td {
                    padding: 12px;
                    text-align: center;
                    border-bottom: 1px solid #eee;
                    font-size: 14px;
                }

                

                .paid {
                    color: #27ae60;
                    font-weight: bold;
                }

                .pending {
                    color: #e74c3c;
                    font-weight: bold;
                }

                .btn {
                    padding: 8px 12px;
                    background: #27ae60;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 12px;
                    transition: 0.3s;
                }

                .btn:hover {
                    background: #1e8449;
                }

                .nodues {
                    color: #2c3e50;
                    font-weight: bold;
                    font-size: 13px;
                }
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">

                <div className="title">
                    📊 Village Revenue Dashboard
                </div>

                <div className="table-card">

                    <table>

                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Tax Due</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {residents.map(r => (
                                <tr key={r._id}>

                                    <td>{r.name}</td>

                                    <td>₹{r.taxDetails?.pendingAmount || 0}</td>

                                    <td className={
                                        r.taxDetails?.status === 'Paid'
                                            ? 'paid'
                                            : 'pending'
                                    }>
                                        {r.taxDetails?.status}
                                    </td>

                                    <td>
                                        {r.taxDetails?.status === 'Pending' ? (
                                            <button
                                                onClick={() => handleCollection(r._id)}
                                                className="btn"
                                            >
                                                Mark Paid
                                            </button>
                                        ) : (
                                            <span className="nodues">
                                                ✅ No Dues
                                            </span>
                                        )}
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

            </div>
        </>
    );
};

export default TaxDashboard;