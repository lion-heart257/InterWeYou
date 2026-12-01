import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import API_URL from "../api";

function Setup() {
    const [jobTitle, setjobTitle] = useState('');
    const [skills, setSkill] = useState('');
    const [projects, setProject] = useState('');
    const navigate = useNavigate();
    const [begin, setBegin] = useState(false);
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);
    const [token, setToken] = useState(localStorage.getItem("token"));
    const startInterview = async () => {
    try{
        setBegin(true);
    const response = await fetch(
      `${API_URL}/api/interview/start`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          jobTitle: jobTitle,
          skills: skills,
          projects: projects
        })
      }
    ); 
    const data = await response.json() ;
    navigate('/interview', {
    state: {
        question: data.question,
        jobTitle: jobTitle,
        skills: skills,
        projects: projects
    }
});
}
catch (error) {
    setBegin(false);
    alert("Error beginning the interview. Please try again.");
}
};
useEffect(() => {
        const fetchHistory = async() => {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    return; }
                const response = await fetch(`${API_URL}/api/interview/reports`,{
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                const data = await response.json();
                if(!response.ok){
                    throw new Error(data.message)
                }
                setHistory(data)
            }
            catch(error) {
                console.log(error);
            }
        };
        fetchHistory();
    }, []);
    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setShowHistory(false);
    };
    return (    
    <div className="setup-page">
        <nav className="navbar">
            <div className="logo">
                InterWeYou
            </div>

            <div className="nav-tagline">
                Practice the role. Own the interview.
            </div>

            <div className="auth-buttons">

                {token ? (
                    <>
                        <button onClick={() => setShowHistory(!showHistory)}>
                            History
                        </button>

                        <button onClick={logout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => navigate("/login")}
                            title="Sign in to save interview reports and track your progress over time"
                        >
                            Login
                        </button>

                        <button
                            onClick={() => navigate("/register")}
                            title="Create an account to save interview reports and access history"
                        >
                            Sign Up
                        </button>
                    </>
                )}
            </div>

        </nav>
        {
    showHistory && (
        <aside className="history-sidebar">

            <h2>Your Previous Interviews</h2>

            {history.map((item) => (
                <div
                    key={item._id}
                    className="history-item"
                    onClick={() =>
                        navigate('/report', {
                            state: {
                            reportId: item._id }})
                    }
                >
                    <h3>{item.jobTitle}</h3>

                    <p>
                        {new Date(item.createdAt)
                            .toLocaleString()}
                    </p>
                </div>
            ))}

        </aside>
    )
}
        <main className="setup-container">
            <div className="setup-intro">
                <p className="eyebrow">AI MOCK INTERVIEW</p>

                <h1>
                    Practice the role.<br />
                    <span>Own the interview.</span>
                </h1>
                <p className="description">
                    Get interviewed by AI with questions tailored
                    to your role, skills and projects.
                </p>
            </div>

            <div className="setup-card">
                <div className="input-group">
                    <label>Job Title</label>
                    <input
                        type="text"
                        placeholder="e.g. Frontend Developer"
                        value={jobTitle}
                        onChange={(e) => setjobTitle(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <label>Skills</label>
                    <input
                        type="text"
                        placeholder="e.g. React, JavaScript, Node.js"
                        value={skills}
                        onChange={(e) => setSkill(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <label>Projects</label>
                    <input
                        type="text"
                        placeholder="e.g. Weather Application"
                        value={projects}
                        onChange={(e) => setProject(e.target.value)}
                    />
                </div>

                <button
                    className="start-button"
                    onClick={startInterview}
                    disabled={begin}
                >
                    {begin ? "Beginning Your Interview..." : "Begin Interview"}
                </button>
            </div>

        </main>
        <footer>
            <span>InterWeYou</span>
            <span>AI-powered interview practice</span>
        </footer>

    </div>
    );
}

export default Setup;
