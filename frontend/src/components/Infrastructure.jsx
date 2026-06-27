import React, { useState, useEffect } from 'react';

const Infrastructure = () => {
    const [resources, setResources] = useState({
        waterLevel: 75,
        streetLights: "Auto (Active)",
        wasteCollection: "80% Area Covered",
        powerStatus: "Stable"
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setResources(prev => ({
                ...prev,
                waterLevel: Math.floor(Math.random() * (90 - 70 + 1)) + 70,
                wasteCollection: `${Math.floor(Math.random() * (100 - 80 + 1)) + 80}% Area Covered`
            }));
        }, 5000);

        return () => clearInterval(interval);
    }, []);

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
                }

                .title {
                    text-align: center;
                    color: #1f4e79;
                    margin-bottom: 25px;
                    font-size: 22px;
                }

                /* GRID */
                .grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                    gap: 20px;
                }

                /* CARD */
                .card {
                    background: #fff;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    text-align: center;
                }

                .progress-container {
                    background: #eee;
                    height: 18px;
                    border-radius: 10px;
                    margin: 15px 0;
                    overflow: hidden;
                }

                .badge {
                    color: #fff;
                    padding: 5px 12px;
                    border-radius: 20px;
                    font-size: 13px;
                    display: inline-block;
                    margin-top: 10px;
                }

                p {
                    margin-top: 10px;
                }
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">

                <h2 className="title">🌐 Live Infrastructure Monitor</h2>

                <div className="grid">

                    {/* WATER */}
                    <div className="card">
                        <h4>🚰 Main Water Tank</h4>

                        <div className="progress-container">
                            <div
                                style={{
                                    height: '100%',
                                    width: `${resources.waterLevel}%`,
                                    background: resources.waterLevel < 20 ? '#e74c3c' : '#3498db',
                                    transition: 'width 0.5s ease-in-out'
                                }}
                            ></div>
                        </div>

                        <p>{resources.waterLevel}% Capacity</p>
                    </div>

                    {/* STREET LIGHTS */}
                    <div className="card">
                        <h4>💡 Street Lights</h4>

                        <span className="badge" style={{ background: '#27ae60' }}>
                            {resources.streetLights}
                        </span>

                        <p style={{ fontSize: '12px' }}>
                            Sensor-based Dimming Active
                        </p>
                    </div>

                    {/* WASTE */}
                    <div className="card">
                        <h4>🗑️ Waste Pickup</h4>

                        <p style={{
                            fontSize: '20px',
                            fontWeight: 'bold',
                            color: '#27ae60'
                        }}>
                            {resources.wasteCollection}
                        </p>

                        <p style={{ fontSize: '12px' }}>
                            RFID Tracking Enabled
                        </p>
                    </div>

                    {/* POWER */}
                    <div className="card">
                        <h4>⚡ Village Power Grid</h4>

                        <span className="badge" style={{ background: '#2c3e50' }}>
                            {resources.powerStatus}
                        </span>

                        <p style={{ fontSize: '12px' }}>
                            Voltage: 230V Nominal
                        </p>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Infrastructure;