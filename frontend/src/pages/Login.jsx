import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RegLog.css';
import API_URL from "../api";

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {

            const response = await fetch(
                `${API_URL}/api/interview/login`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );
            const data = await response.json();
            if (!response.ok) {
                alert(data.message);
                return;
            }
            localStorage.setItem('token', data.token);
            alert("Login successful!");
            navigate('/');

        } catch (error) {

            console.log(error);
            alert("Login failed. Please try again.");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2>Welcome back</h2>

                <p>
                    Sign in to save your interview reports and track your progress.
                </p>
                <form onSubmit={handleLogin}>
                    <div className="input-group">

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="input-group">

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="start-button"
                    >
                        Login
                    </button>
                </form>

                <p>
                    Don't have an account?{' '}
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                    >
                        Sign Up
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Login;
