import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Report.css';
import API_URL from "../api";

function Report() {

    const navigate = useNavigate();
    const location = useLocation();

    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        console.log("REPORT PAGE STATE:", location.state);

        // CASE 1: Fresh report
        if (location.state?.report) {
            console.log("FRESH REPORT RECEIVED:", location.state.report);

            setReport(location.state.report);
            setLoading(false);

            return;
        }

        // CASE 2: Old report from history
        if (location.state?.reportId) {
            console.log("FETCHING OLD REPORT:", location.state.reportId);

            const fetchReport = async () => {
                try {

                    const token = localStorage.getItem("token");

                    const response = await fetch(
                        `${API_URL}/api/interview/report/${location.state.reportId}`,
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );

                    const data = await response.json();

                    console.log("OLD REPORT RESPONSE:", data);

                    if (!response.ok) {
                        throw new Error(data.message);
                    }

                    setReport(data);

                } catch (error) {
                    console.log("REPORT FETCH ERROR:", error);
                } finally {
                    setLoading(false);
                }
            };

            fetchReport();
            return;
        }

        // Nothing was passed to this page
        console.log("NO REPORT DATA");

        setLoading(false);

    }, [location.state]);

    if (loading) {
        return <h2>Loading report...</h2>;
    }

    if (!report) {
        return (
            <div className="interview-page">
                <h2>No report found</h2>
                <button onClick={() => navigate('/')}>
                    Start New Interview
                </button>
            </div>
        );
    }    
    return (
        <div className="report-page">
            <header className="report-header">

                <div className="report-logo">
                    InterWeYou
                </div>

                <div className="report-label">
                    INTERVIEW REPORT
                </div>
            </header>


            <main className="report-container">

                <div className="report-intro">
                    <div className="report-check">
                        ✓
                    </div>
                    <p className="report-eyebrow">
                        INTERVIEW COMPLETE
                    </p>
                    <h1>
                        Here's your<br />
                        <span>interview assessment.</span>
                    </h1>

                    <p className="report-description">
                        Your responses have been evaluated by AI.
                        Review the feedback below to understand
                        your strengths and areas for improvement.
                    </p>

                </div>
                <section className="score-card">

                    <p className="card-eyebrow">
                        OVERALL SCORE
                    </p>
                    <div className="score">
                        {report.score}
                        <span>/10</span>
                    </div>
                    <p className="score-summary">
                        {report.summary}
                    </p>

                </section>

                <section className="feedback-card">

                    <div className="feedback-header">
                        <h2>Strengths</h2>
                    </div>

                    <div className="feedback-list">
                        {report.strengths.map((strength, index) => (
                            <div className="feedback-item" key={index}>
                                <span className="feedback-icon">✓</span>
                                <p>{strength}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="feedback-card">
                    <div className="feedback-header">
                        <h2>Areas for Improvement</h2>
                    </div>

                    <div className="feedback-list">
                        {report.improvements.map((improvement, index) => (
                            <div className="feedback-item" key={index}>
                                <span className="feedback-icon">→</span>
                                <p>{improvement}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="feedback-card">
                    <div className="feedback-header">
                        <h2>Technical Performance</h2>
                    </div>

                    <p className="feedback-text">
                        {report.technicalPerformance}
                    </p>
                </section>

                <section className="feedback-card">

                    <div className="feedback-header">
                        <h2>Communication</h2>
                    </div>
                    <p className="feedback-text">
                        {report.communication}
                    </p>

                </section>

                <section className="feedback-card">
                    <div className="feedback-header">
                        <h2>Project Discussion</h2>
                    </div>
                    <p className="feedback-text">
                        {report.projectDiscussion}
                    </p>
                </section>

                <section className="verdict-card">
                    <p className="card-eyebrow">
                        FINAL VERDICT
                    </p>
                    <p className="verdict-text">
                        {report.verdict}
                    </p>
                </section>

                <button
                    className="new-interview-button"
                    onClick={() => navigate('/')}
                >
                    Start New Interview
                    <span>→</span>
                </button>
            </main>


            <footer className="report-footer">
                <span>InterWeYou</span>
                <span>
                    Practice the role. Own the interview.
                </span>
            </footer>
        </div>
    );
}

export default Report;