# Personal Career Navigator

Your AI-powered Career Co-Pilot dashboard with intelligent resume analysis and personalized 30-day roadmaps.

## Features

- **Resume Upload** – Drag & drop PDF or Word documents for AI-powered skill extraction
- **GitHub & LinkedIn Validation** – Verifies profile URLs (GitHub via API, LinkedIn format + optional Proxycurl)
- **Skill Analysis** – AI extracts skills, languages, tools, frameworks, extracurriculars from your resume
- **30-Day Roadmap** – Personalized career milestones based on your actual profile
- **Light/Dark Theme** – Animated toggle with distinct aesthetics

## Tech Stack

**Frontend**: React 19, Vite 7, TailwindCSS v4, Framer Motion, Lucide Icons  
**Backend**: Node.js, Express, OpenAI GPT-4o, pdf-parse, mammoth

## Setup

### 1. Install dependencies

```bash
# Frontend
npm install

# Backend
cd server && npm install
```

### 2. Configure API keys

Copy the example env and add your OpenAI key (required):

```bash
cd server
cp env.example .env
```

Edit `server/.env` and set:
- **OPENAI_API_KEY** (required) – [Get from OpenAI](https://platform.openai.com/api-keys)

See [API_KEYS.md](./API_KEYS.md) for optional keys (GitHub token, Proxycurl).

### 3. Run the app

**Terminal 1 – Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 – Frontend:**
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## API Keys Summary

| Key | Required | Purpose |
|-----|----------|---------|
| OPENAI_API_KEY | Yes | Resume analysis + roadmap generation |
| GITHUB_TOKEN | No | Higher GitHub validation rate limit |
| PROXYCURL_API_KEY | No | LinkedIn profile existence check |
