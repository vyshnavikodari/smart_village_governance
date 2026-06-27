import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [creds, setCreds] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        if (creds.username === 'admin' && creds.password === 'hanamkonda123') {
            localStorage.setItem('isAdmin', 'true');
            window.location.href = '/admin';
        } else {
            alert("Invalid Admin Credentials!");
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

                /* MAIN */
                .container {
                    width: 100%;
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                    background: #f4f7fb;
                    padding: 30px;
                    padding-top: 80px; /* pushes form below header nicely */
                }

                /* LOGIN CARD */
                .card {
                    width: 100%;
                    max-width: 420px;
                    background: #fff;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.12);
                    text-align: center;
                }

                .title {
                    color: #1f4e79;
                    margin-bottom: 20px;
                    font-size: 22px;
                    font-weight: bold;
                }

                input {
                    width: 100%;
                    padding: 12px;
                    margin-bottom: 15px;
                    border: 1px solid #ccc;
                    border-radius: 6px;
                    font-size: 14px;
                }

                input:focus {
                    border-color: #1f4e79;
                    outline: none;
                }

                button {
                    width: 100%;
                    padding: 12px;
                    background: #2c3e50;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: bold;
                    transition: 0.3s;
                }

                button:hover {
                    background: #1f4e79;
                }

                .subtitle {
                    font-size: 12px;
                    color: #777;
                    margin-bottom: 20px;
                }
            `}</style>

            {/* HEADER */}
            <div className="header">
                Smart Village Governance Portal
            </div>

            {/* MAIN */}
            <div className="container">

                <div className="card">

                    <div className="title">🔐 Admin Login</div>
                    <div className="subtitle">
                        Secure Access Control Panel
                    </div>

                    <form onSubmit={handleLogin}>

                        <input
                            type="text"
                            placeholder="Username"
                            onChange={e =>
                                setCreds({ ...creds, username: e.target.value })
                            }
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            onChange={e =>
                                setCreds({ ...creds, password: e.target.value })
                            }
                            required
                        />

                        <button type="submit">
                            Access Control Panel
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
};

export default Login;