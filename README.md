# InterWeYou : AI-Powered Mock Interview Platform

**Practice the role. Own the interview.**

InterWeYou is a full-stack AI-powered mock interview platform that helps users prepare for technical and professional interviews through interactive, role-based interview sessions.

Users can enter their target job role, skills and project experience, participate in an AI-driven interview, and receive a performance report with personalized feedback and areas for improvement.

 **Live Demo:** https://interweyou.onrender.com/
 
> **Note:** The backend runs on a Render free instance, which spins down after 15 minutes of inactivity. 
Please allow up to **60 seconds** for the first API request to respond while the server boots up.

---

## Features

- **AI-Powered Interviews:** Dynamically generated interview questions tailored to the user's target role, skills and projects.
- **Interactive Interview Sessions:** Answer questions one at a time in a structured interview environment.
- **Intelligent Evaluation:** AI evaluates responses based on technical accuracy, communication and relevance.
- **Performance Reports:** Receive an overall score, strengths, areas for improvement, technical performance analysis and a final verdict.
- **User Authentication:** Secure registration and login using JWT-based authentication.
- **Interview History:** Logged-in users can revisit their previous interview reports.
- **Guest Access:** Users can participate in interviews without creating an account. Guest interview reports are not saved to personal history.
- **Persistent Storage:** MongoDB stores user accounts and interview reports.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Integration | Google Gemini 2.5 Flash, Google GenAI SDK |
| Authentication | JWT, bcrypt |
| Deployment | Render |
| Version Control | Git, GitHub |

## Architecture

InterWeYou follows a client-server architecture.

```text
                USER
                  |
                  v
          React + Vite Frontend
                  |
                  | HTTP Requests
                  v
           Node.js + Express
                  |
          +-------+--------+
          |                |
          v                v
     Gemini API       MongoDB Atlas
          |                |
          v                v
   AI Questions &      User Accounts
    Evaluation        Interview Reports
          |
          v
    Performance Report
          |
          v
      React Frontend
```

## Getting Started

Follow these steps to run InterWeYou locally.

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd InterWeYou
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm start
```

The backend runs at:

`http://localhost:8080`

### 3. Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGODB_URI` | MongoDB connection string |
| `GEMINI_API_KEY` | Google Gemini API key |
| `JWT_SECRET` | Secret used for JWT authentication |
| `VITE_API_URL` | Backend API base URL used by the frontend |

**Important:** Never commit API keys, database credentials, JWT secrets or `.env` files to GitHub.

## Deployment

InterWeYou is deployed using Render.

- **Frontend:** Render Static Site
- **Backend:** Render Web Service
- **Database:** MongoDB Atlas
- **AI:** Google Gemini API

The frontend communicates with the deployed backend through the `VITE_API_URL` environment variable.

## About

Developed as a full-stack project to explore AI integration, backend development, database management, authentication and cloud deployment.

---
