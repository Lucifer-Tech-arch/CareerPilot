# 🚀 CareerPilot — AI-Powered Career & Recruitment Platform

CareerPilot is a modern full-stack AI-powered recruitment and career platform built using **Next.js**, **Express.js**, **PostgreSQL**, and **LLM integrations**.

The platform provides intelligent hiring workflows, AI resume analysis, job recommendations, AI interview systems, and scalable recruitment infrastructure — all powered directly from a unified Express backend architecture.

---

# ✨ Features

## 👨‍💼 Authentication & User Management
- JWT Authentication
- Role-Based Access Control (RBAC)
- Employer & Candidate portals
- Protected routes
- Session management

## 🤖 AI Features
- AI Resume Analysis
- AI Job Description Generator
- AI Career Recommendations
- AI Interview Assistant
- RAG-based AI Chatbot
- Embedding & Vector Search
- Gemini / OpenAI integrations

## 💼 Recruitment Features
- Job posting & management
- Resume uploads
- Candidate applications
- AI candidate-job matching
- Advanced search & filtering
- Employer dashboards

## ⚡ Backend Features
- Modular Express architecture
- REST APIs
- AI services integrated directly in Node.js
- Scalable service layer
- Middleware-based architecture
- Vector database support
- Centralized error handling

---

# 🏗️ Tech Stack

## Frontend
- Next.js
- React
- Tailwind CSS
- Shadcn UI

## Backend
- Node.js
- Express.js
- JWT Authentication

## Database
- PostgreSQL (Neon DB)
- Prisma ORM / Drizzle ORM

## AI Stack
- Google Gemini API
- OpenAI API
- LangChain
- Vector Embeddings
- RAG Pipelines

## Dev Tools
- Git & GitHub
- Postman
- Docker (Optional)
- Vercel
- Railway / Render

---

# 📁 Project Structure

```bash
CareerPilot/
│
├── frontend/                         # Next.js Frontend
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── store/
│   └── utils/
│
├── Server/                           # Express Backend + AI Services
│   ├── src/
│   │
│   │   ├── ai/                       # AI Layer
│   │   │   ├── providers/
│   │   │   │   ├── gemini.provider.js
│   │   │   │   └── openai.provider.js
│   │   │   │
│   │   │   ├── rag/
│   │   │   │   ├── chunking.js
│   │   │   │   ├── embeddings.js
│   │   │   │   ├── retriever.js
│   │   │   │   └── vectorStore.js
│   │   │   │
│   │   │   └── services/
│   │   │       ├── chat.service.js
│   │   │       ├── interview.service.js
│   │   │       ├── jd.service.js
│   │   │       ├── recommendation.service.js
│   │   │       └── resume.service.js
│   │
│   │   ├── config/
│   │   ├── middlewares/
│   │   ├── modules/
│   │   │   ├── admin/
│   │   │   ├── ai/
│   │   │   ├── auth/
│   │   │   └── jobs/
│   │
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
└── README.md
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/CareerPilot.git
cd CareerPilot
```

---

# 🖥️ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# 🔥 Backend + AI Setup

```bash
cd Server
npm install
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# 🔑 Environment Variables

## Frontend `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## Backend `.env`

```env
PORT=5000

DATABASE_URL=your_neon_database_url

JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_key

OPENAI_API_KEY=your_openai_key
```

---

# 🧠 AI Architecture

```text
Frontend (Next.js)
        │
        ▼
Express Backend
        │
        ├── Authentication APIs
        ├── Jobs APIs
        ├── User APIs
        ├── Admin APIs
        │
        └── AI Layer
              │
              ├── Gemini Provider
              ├── OpenAI Provider
              ├── Resume Analysis
              ├── Job Description Generator
              ├── Recommendation Engine
              ├── Interview Assistant
              └── RAG Chat System
```

---

# 🔍 RAG Pipeline Flow

```text
Documents
    │
    ▼
Chunking
    │
    ▼
Embeddings Generation
    │
    ▼
Vector Storage
    │
    ▼
Retriever
    │
    ▼
LLM Response Generation
```

---

# 🔒 Authentication Flow

```text
User Login
    │
    ▼
JWT Token Generated
    │
    ▼
Stored in Client
    │
    ▼
Protected API Requests
    │
    ▼
RBAC Middleware Validation
```

---

# 📡 API Endpoints

## Auth

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

## Jobs

```http
GET    /api/jobs
POST   /api/jobs
PUT    /api/jobs/:id
DELETE /api/jobs/:id
```

## AI

```http
POST /api/ai/chat
POST /api/ai/analyze-resume
POST /api/ai/generate-jd
POST /api/ai/recommend
POST /api/ai/interview
```

---

# 🚀 Deployment

## Frontend
- Vercel

## Backend
- Railway
- Render
- AWS EC2

## Database
- Neon PostgreSQL

---

# 🛠️ Development Commands

## Frontend

```bash
npm run dev
npm run build
npm run lint
```

## Backend

```bash
npm run dev
npm start
```

---

# 📌 Future Enhancements

- AI Voice Interviews
- Real-time Notifications
- Video Resume Analysis
- Multi-tenant Architecture
- AI Analytics Dashboard
- WebSocket-based live chat
- Advanced recommendation engine

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

Developed by Krishna Goswami 🚀

---

# ⭐ Support

If you like this project, give it a ⭐ on GitHub.
