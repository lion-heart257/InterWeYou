import { useState } from 'react'
import './App.css'

function App() {
  const [jobTitle, setjobTitle] = useState('');
  const [skills, setSkill] = useState('');
  const [projects, setProject] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [quesno, setQuesno] = useState(1);
  const [complete, setComplete] = useState(false);
  const [report, setReport] = useState('');
  const startInterview = async () => {
    const response = await fetch(
      'http://localhost:8080/api/interview/start',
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
    setQuestion(data.question);
  };

  const answerInterview = async () => {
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
      endInterview();
    }
    else {
      setQuestion(data.question);
      setQuesno(data.quesno);
      setAnswer('');
    }
};
const endInterview = async () => {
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
    setReport(data.report);
};
    return (
      <div>
        <h1>AI Mock Interview</h1>
        <h3> Job Title </h3>
        <input type="text" placeholder="Job you're applying for..." value={jobTitle} onChange = {(e) => setjobTitle(e.target.value)} />
        <h3> Skills </h3>
        <input type="text" placeholder="Specify all skills..." value={skills} onChange = {(e) => setSkill(e.target.value)} />
        <h3> Projects </h3>
        <input type="text" placeholder="Projects you have done..." value={projects} onChange = {(e) => setProject(e.target.value)} />
        <button onClick={startInterview}> Start Interview </button>
        {!complete && (
          <>
          <h2> {question} </h2>
        <textarea placeholder="Type your answer.." value={answer} onChange = {(e) => setAnswer(e.target.value)} />        
        <button onClick={ answerInterview }> Submit Answer </button>
          </>
        )}
        {complete && (
          <>
          <h2> Interview Completed! </h2>
          <h3> Report generated: </h3>
          <p> {report} </p>
          </>
        )}             

      </div>        
    );
}


export default App;