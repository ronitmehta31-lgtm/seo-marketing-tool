# SEO Automation Tool - Project Guidelines

## Project Overview
A comprehensive SEO marketing automation tool built with Node.js/Express backend, React frontend, and CLI tool. Uses OpenAI API to generate backlinks, analyze keywords, create content, optimize SEO, analyze competitors, perform site audits, and track SERP rankings.

## Technology Stack
- **Backend**: Node.js with Express.js
- **Frontend**: React with Vite
- **CLI**: Node.js CLI with Commander
- **Database**: MongoDB
- **AI**: OpenAI API (GPT-4/GPT-3.5)
- **Web Scraping**: Cheerio, Axios
- **Authentication**: JWT

## Key Features
1. Backlink Analysis & Generation
2. Keyword Research & Analysis
3. AI Content Generation
4. On-Page SEO Optimization
5. Competitor Analysis
6. Technical Site Audits
7. Link Building Outreach Templates
8. SERP Ranking Tracking

## Project Structure
```
seo-tool/
├── backend/           # Express.js API
├── frontend/          # React dashboard
├── cli/               # Command-line tool
├── shared/            # Shared utilities
├── docs/              # Documentation
└── config/            # Configuration files
```

## Development Guidelines
- Use TypeScript for type safety
- Follow RESTful API conventions
- Implement proper error handling
- Store API keys in .env files
- Use environment variables for configuration
