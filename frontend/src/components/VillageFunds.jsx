import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const VillageFunds = () => {
    const [funds, setFunds] = useState([]);

    useEffect(() => {
        const fetchFunds = async () => {
            try {
                // Fetching the updated fund data from your backend
                const res = await axios.get('http://localhost:5000/api/admin/all-funds');
                setFunds(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchFunds();
    }, []);

    // Logic to calculate totals based on the VillageFund schema
    // If your backend returns an array with one main fund object:
    const fundRecord = funds[0] || { totalAllocation: 0, remainingBalance: 0, spentBySector: {} };
    
    const totalAllocated = Number(fundRecord.totalAllocation) || 0;
    const remaining = Number(fundRecord.remainingBalance) || 0;
    const totalSpent = totalAllocated - remaining;

    const utilizationRate =
        totalAllocated > 0
            ? ((totalSpent / totalAllocated) * 100).toFixed(1)
            : 0;

    const COLORS = ['#e74c3c', '#27ae60']; // Red for Utilized, Green for Remaining

    const summaryData = [
        { name: 'Utilized', value: totalSpent },
        { name: 'Remaining', value: remaining }
    ];

    // Preparing the sector breakdown for the table
    const sectorData = fundRecord.spentBySector 
        ? Object.entries(fundRecord.spentBySector).map(([sector, amount]) => ({
            purpose: sector,
            spent: amount,
            status: amount > 0 ? 'In Progress' : 'Pending'
        }))
        : [];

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
                    margin-bottom: 25px;
                    font-size: 22px;
                    font-weight: bold;
                }

                .stats {
                    display: flex;
                    gap: 20px;
                    justify-content: center;
                    flex-wrap: wrap;
                    margin-bottom: 25px;
                }

                .statBox {
                    background: #fff;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.06);
                    text-align: center;
                    min-width: 220px;
                }

                .grid {
                    display: grid;
                    grid-template-columns: 1fr 1.5fr;
                    gap: 20px;
                }

                .card {
                    background: #fff;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    text-align: left;
                    padding: 12px;
                    background: #1f4e79;
                    color: white;
                    font-size: 14px;
                }

                td {
                    padding: 12px;
                    border-bottom: 1px solid #eee;
                    font-size: 14px;
                }

                tr:hover {
                    background: #f1f6ff;
                }

                .badge {
                    padding: 4px 10px;
                    border-radius: 12px;
                    font-size: 12px;
                    display: inline-block;
                }

                .completed {
                    background: #d4edda;
                    color: #155724;
                }

                .pending {
                    background: #fff3cd;
                    color: #856404;
                }
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">
                <div className="title">
                    🏛️ Village Finance & Transparency Portal
                </div>

                {/* STATS */}
                <div className="stats">
                    <div className="statBox">
                        <h3>₹{totalAllocated.toLocaleString()}</h3>
                        <p>Total Government Funds</p>
                    </div>

                    <div className="statBox">
                        <h3 style={{ color: '#e67e22' }}>
                            {utilizationRate}%
                        </h3>
                        <p>Utilization Rate</p>
                    </div>

                    <div className="statBox">
                        <h3 style={{ color: '#27ae60' }}>₹{remaining.toLocaleString()}</h3>
                        <p>Remaining Funds</p>
                    </div>
                </div>

                {/* GRID */}
                <div className="grid">
                    {/* PIE CHART */}
                    <div className="card">
                        <h4>📊 Overall Utilization</h4>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={summaryData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    dataKey="value"
                                >
                                    {summaryData.map((_, index) => (
                                        <Cell key={index} fill={COLORS[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* TABLE */}
                    <div className="card">
                        <h4>📑 Expenditure Breakdown by Sector</h4>
                        <table>
                            <thead>
                                <tr>
                                    <th>Sector/Purpose</th>
                                    <th>Total Spent</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sectorData.map((item, i) => (
                                    <tr key={i}>
                                        <td>{item.purpose}</td>
                                        <td>₹{item.spent.toLocaleString()}</td>
                                        <td>
                                            <span className={`badge ${item.spent > 0 ? 'completed' : 'pending'}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {sectorData.length === 0 && (
                                    <tr>
                                        <td colSpan="3" style={{textAlign: 'center'}}>No expenditure data available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default VillageFunds;