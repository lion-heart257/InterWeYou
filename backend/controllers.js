const { GoogleGenAI } = require('@google/genai')
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});
const Report = require("./Reportformat");

let interview = {
    jobTitle: "",
    skills: "",
    projects: "",
    history: []
};

const maxques = 7;

const startInterview = async (req, res) => {
    try {
        const { jobTitle, skills, projects } = req.body ;
        const prompt = 
        `You are an experienced ${jobTitle} part of the industry for 10 years, conducting a mock interview.
        Job Title: ${jobTitle}
        Skills: ${skills}
        Projects: ${projects}
        Start the interview by asking the candidate the first appropriate question.
        Rules:
        - Act like a professional interviewer.
        - Ask only ONE question.
        - Do not provide the answer.
        - Keep the question relevant to the job title and candidate's skills/projects.
        - Do not evaluate the candidate yet.
        `;        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        res.json({
            message: 'Interview started',
            question: response.text
        });
        interview = {
            jobTitle,
            skills,
            projects,
            history: [
                {
                    question: response.text,
                    answer: null
                }
            ]
        };
    }
    catch(error) {
        console.log(error)
        res.status(500).json ({
            message: 'Failed to start interview'
        });
    }
};

const answerInterview = async (req, res) => {
    try {
        const { answer } = req.body ;
        const lastIndex = interview.history.length - 1;
        interview.history[lastIndex].answer = answer;

        if((interview.history.length >= maxques) || answer.toLowerCase() == "exit") {
            return res.json({
                message: 'Interview completed'
            });
        }

         const prompt =
        `You are an experienced ${interview.jobTitle} interviewer with 10 years of industry experience.

        Candidate Profile:
        Job Title: ${interview.jobTitle}
        Skills: ${interview.skills}
        Projects: ${interview.projects}

        Interview History:
        ${interview.history}
        The candidate has answered the latest question.
        Your task is to ask the next appropriate interview question.

        Rules:
        - Ask exactly ONE question.
        - Base the next question on the candidate's previous answers.
        - Do not repeat questions already asked or similar to what asked.
        - Each question should target a different interview dimension.
        - If you want to ask questions related to the same skill or project, make sure it is a follow-up to the previous answer by the candidate rather than repeating the same question.
        - If a previous answer naturally requires a follow-up, only ask it if the follow-up explores a genuinely new aspect.
        - Keep the question relevant to the job title, skills and projects.
        - Gradually adjust the difficulty based on the candidate's performance.
        - Do not provide the answer.
        - Do not evaluate or comment on the candidate.
        - Return only the next interview question.
        `;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        interview.history.push({
            question: response.text,
            answer: null
        });
        res.json({
            message: 'Next question received',
            question: response.text,
            quesno: interview.history.length
        });
    }
    catch(error) {
        console.log(error)
        res.status(500).json ({
            message: 'Failed to get question'
        });
    }
};

const endInterview = async (req, res) => {
    try {
        const prompt = `
        You are a senior interviewer.

        Candidate Profile:
        Job Title:
        ${interview.jobTitle}
        Skills:
        ${interview.skills}
        Projects:
        ${interview.projects}
        Interview Transcript:
        ${JSON.stringify(interview.history)}

        
        Evaluate the candidate based ONLY on their interview responses and the information provided above.
        If the candidate ended the interview through 'exit' then mention it ONCE and leave it, dont be too harsh based on that fact.

        Return ONLY valid JSON.
        Do NOT include markdown.
        Do NOT include code fences.
        Do NOT include any text before or after the JSON.

        Use EXACTLY this structure:

        {
        "score": 0,
        "summary": "One or two sentence overall assessment.",
        "strengths": [
            "Specific strength demonstrated during the interview.",
            "Specific strength demonstrated during the interview.",
            "Specific strength demonstrated during the interview."
        ],
        "improvements": [
            "Specific area that could be improved.",
            "Specific area that could be improved.",
            "Specific area that could be improved."
        ],
        "technicalPerformance": "Brief assessment of the candidate's technical knowledge, correctness, depth, and problem-solving ability.",
        "communication": "Brief assessment of how clearly, logically, and confidently the candidate communicated their answers.",
        "projectDiscussion": "Brief assessment of how well the candidate understood and explained their projects, implementation decisions, and challenges.",
        "verdict": "Concise final assessment of the candidate's readiness for the target role."
        }

        Scoring guidelines:
        - Give a score from 0 to 10.
        - Evaluate the candidate's actual answers, not just the skills they listed.
        - Do not give a high score merely because the candidate mentioned a technology.
        - Consider technical correctness, depth, reasoning, communication, and ability to explain projects.
        - Be fair to an entry-level candidate.
        - Do not penalize the candidate for not knowing advanced topics that are unreasonable for their stated role.
        - The feedback should be specific and useful rather than generic.

        Important:
        - Do not invent technologies, projects, achievements, or answers that were not provided.
        - If an answer was weak or incomplete, mention that honestly.
        - If the candidate did not demonstrate enough evidence to evaluate something, say so rather than making assumptions.
        - Do not be too harsh, nor too soft in evaluation.
        `;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });
        console.log('GEMINI RAW RESPONSE');
        console.log(response.text);
        const report = JSON.parse(response.text);
        const savedReport = await Report.create({
             jobTitle: interview.jobTitle,
            score: report.score,
            summary: report.summary,
            strengths: report.strengths,
            improvements: report.improvements,
            technicalPerformance: report.technicalPerformance,
            communication: report.communication,
            projectDiscussion: report.projectDiscussion,
            verdict: report.verdict
        });

        interview = {
        jobTitle: "",
        skills: "",
        projects: "",
        history: []
        };
        console.log("SAVED REPORT ID",savedReport._id);
        
        res.json({
            message: "Interview report",
            report: report,
            reportId: savedReport._id.toString()
        });       

    }
    catch(error) {
        console.log(error)
        res.status(500).json ({
            message: 'Failed to get question'
        });
    }
};

const getReportbyid = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id) ;
        if(!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }
        res.json(report);
    }
    catch(error) {
        console.log(error)
        res.status(500).json({
            message: "Failed to fetch report"
        });
    }
};

const getReports = async (req, res) => {
    try {
        const reports = await Report.find().select("jobTitle createdAt").sort({ createdAt: -1});
        res.json(reports);
    }
    catch(error) {
        console.log(error)
        res.status(500).json({
            message: "Failed to fetch history"
        });
    }
};


module.exports = {
    startInterview,
    answerInterview,
    endInterview,
    getReportbyid,
    getReports
};