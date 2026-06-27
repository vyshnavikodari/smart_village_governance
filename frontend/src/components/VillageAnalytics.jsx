import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    PieChart, Pie, Cell,
    BarChart, Bar, XAxis, YAxis,
    Tooltip, Legend, ResponsiveContainer,
    AreaChart, Area, CartesianGrid
} from 'recharts';

const VillageAnalytics = () => {
    const [stats, setStats] = useState({
        incomeLevels: [],
        landStats: [],
        landDistribution: [],
        registrationTrend: []
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/admin/all-residents');
                processData(res.data);
            } catch (err) {
                console.error("Error fetching analytics data", err);
            }
        };
        fetchData();
    }, []);

    const processData = (residents) => {
        const levels = [
            { name: 'Low (<2L)', value: residents.filter(r => Number(r.income) < 200000).length },
            { name: 'Mid (2L-5L)', value: residents.filter(r => Number(r.income) >= 200000 && Number(r.income) < 500000).length },
            { name: 'High (>5L)', value: residents.filter(r => Number(r.income) >= 500000).length },
        ];

        const land = [
            { name: 'Farmers', count: residents.filter(r => Number(r.property?.areaSqFt) > 0).length },
            { name: 'Non-Farmers', count: residents.filter(r => Number(r.property?.areaSqFt) === 0).length },
        ];

        const landDist = [
            { range: 'Small (<500)', count: residents.filter(r => Number(r.property?.areaSqFt) > 0 && Number(r.property?.areaSqFt) < 500).length },
            { range: 'Medium (500-2k)', count: residents.filter(r => Number(r.property?.areaSqFt) >= 500 && Number(r.property?.areaSqFt) < 2000).length },
            { range: 'Large (>2k)', count: residents.filter(r => Number(r.property?.areaSqFt) >= 2000).length },
        ];

        const trend = residents.slice(-5).map((r) => ({
            name: r.name.split(' ')[0],
            income: Number(r.income)
        }));

        setStats({
            incomeLevels: levels,
            landStats: land,
            landDistribution: landDist,
            registrationTrend: trend
        });
    };

    const COLORS = ['#0088FE', '#FFBB28', '#FF8042'];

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

                .grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
                    gap: 20px;
                }

                .card {
                    background: #fff;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    text-align: center;
                }

                h4 {
                    margin-bottom: 10px;
                    color: #2c3e50;
                }
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">

                <div className="title">
                    🏛️ Village Administration Insights
                </div>

                <div className="grid">

                    {/* PIE CHART */}
                    <div className="card">
                        <h4>💰 Income Demographic</h4>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={stats.incomeLevels}
                                    innerRadius={60}
                                    outerRadius={80}
                                    dataKey="value"
                                    label
                                >
                                    {stats.incomeLevels.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* BAR CHART 1 */}
                    <div className="card">
                        <h4>🌾 Occupational Ratio</h4>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={stats.landStats}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="count" fill="#27ae60" barSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* BAR CHART 2 */}
                    <div className="card">
                        <h4>📏 Property Distribution</h4>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={stats.landDistribution}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="range" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="count" fill="#e67e22" barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* AREA CHART */}
                    <div className="card">
                        <h4>📈 Registration Trends</h4>
                        <ResponsiveContainer width="100%" height={250}>
                            <AreaChart data={stats.registrationTrend}>
                                <defs>
                                    <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3498db" stopOpacity={0.8}/>
                                        <stop offset="95%" stopColor="#3498db" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <CartesianGrid strokeDasharray="3 3" />
                                <Tooltip />
                                <Area
                                    type="monotone"
                                    dataKey="income"
                                    stroke="#2980b9"
                                    fill="url(#income)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                </div>

            </div>
        </>
    );
};

export default VillageAnalytics;