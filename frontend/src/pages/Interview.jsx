import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Interview.css';

function Interview() {
    const location = useLocation();
    const navigate = useNavigate();
    if(!location.state) {
        return (
            <div className='interview-page'>
                <h2> No active interview found </h2>
                <button onClick={() => navigate('/')}> Start New Interview </button>
                </div>            
        )
    }
    const { question, jobTitle, skills, projects } = location.state;
    const [currentQuestion, setCurrentQuestion] = useState(question);
    const [answer, setAnswer] = useState('');
    const [quesno, setQuesno] = useState(1);
    const [complete, setComplete] = useState(false);
    const [loading, setLoading] = useState(false);
    const [ending, setEnding] = useState(false);
    const answerInterview = async () => {
        if (!answer.trim()) {
        alert("Please enter an answer.");
        return;
    }
    setLoading(true);
    try {
    const response = await fetch(
        'http://localhost:8080/api/interview/answer',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                answer: answer
            })
        }
    );
    const data = await response.json();
    if(data.message == 'Interview completed') {
      setComplete(true);
      await endInterview();
    }
    else {
      setCurrentQuestion(data.question);
      setQuesno(data.quesno);
      setAnswer('');
    }
}
catch (error) {
    console.log(error);
    alert("Something went wrong. Please try again");
}
finally {
setLoading(false);
}
};
const endInterview = async () => {
    setEnding(true);
    const response = await fetch(
        'http://localhost:8080/api/interview/end',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );
    const data = await response.json() ;
    console.log("END RESPONSE:", data);
    console.log("REPORT BEFORE SAVE:", data.report);
    const token = localStorage.getItem("token");
    if (token) {
        try {
            await fetch(
                "http://localhost:8080/api/interview/save-report",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(data.report)
                }
            );
        }
        catch (error) {
            console.log("Report could not be saved:", error);
        }
    }
    console.log("END RESPONSE:", data);
    navigate(`/report`, {
        state: {
            report: data.report
        }
    })

};
    return (
        <div className="interview-page">

        <header className="interview-header">
            <div>
                <div className="interview-logo">InterWeYou</div>
                <div className="interview-subtitle">
                    Practice the role. Own the interview.
                </div>
            </div>

            <div className="question-count">
                Question {quesno} / 7
            </div>
        </header>


        <main className="interview-container">

            {!complete && (
                <>
                    <div className="interviewer-label">
                        AI INTERVIEWER
                    </div>
                    <div className="question-card">
                        <div className="ai-icon">
                            AI
                        </div>
                        <h2>{currentQuestion}</h2>
                    </div>

                    <div className="response-section">

                        <label>YOUR RESPONSE</label>
                        <textarea
                            placeholder="Type your answer..."
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                        />
                        <button
                            className="submit-button"
                            onClick={answerInterview}
                            disabled={loading}
                        >
                            {loading ? "Loading..." : "Submit Answer"} 
                        </button>
                        <button
                            className="exit-button"
                            onClick={() => {
                                if(window.confirm("Are you sure you want to end the interview?")) {
                                    endInterview()}
                                }}
                            disabled={ending}
                        >
                            {ending ? "Preparing Report..." : "End Interview" }
                        </button>
                    </div>
                </>
            )}

            {complete && (
                <div className="completion-message">
                    <div className="completion-icon">✓</div>
                    <h1>Interview Completed</h1>
                    <p>
                        Your responses have been evaluated.
                        Preparing your report...
                    </p>
                </div>
            )}
        </main>
    </div>
    );
}

export default Interview;