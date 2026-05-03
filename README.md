# SEO Marketing Automation Tool

A comprehensive SEO automation tool that uses AI to generate backlinks, perform keyword research, create optimized content, analyze competitors, conduct site audits, and track SERP rankings.

## 🚀 Features

- **Backlink Generation & Analysis** - AI-powered backlink discovery and generation
- **Keyword Research** - Advanced keyword analysis and gap identification
- **Content Generation** - AI creates SEO-optimized blog posts and metadata
- **On-Page SEO Optimization** - Automatic optimization suggestions
- **Competitor Analysis** - Deep competitive intelligence
- **Technical Site Audits** - Automated SEO site health checks
- **Link Building Templates** - Ready-to-use outreach templates
- **SERP Ranking Tracking** - Monitor keyword rankings over time

## 📋 Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: React + Vite
- **CLI**: Commander.js
- **Database**: MongoDB
- **AI**: OpenAI API (GPT-4/GPT-3.5)
- **Web Scraping**: Cheerio + Axios

## 🛠️ Installation

### Prerequisites
- Node.js 16+ 
- MongoDB
- OpenAI API key

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/seo-marketing-tool.git
cd seo-marketing-tool
```

2. **Install dependencies**
```bash
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
cd cli && npm install && cd ..
```

3. **Create environment file**
```bash
cp .env.example .env
# Edit .env with your API keys and configuration
```

4. **Start development servers**

Backend:
```bash
npm run dev:backend
```

Frontend (in another terminal):
```bash
npm run dev:frontend
```

CLI tool:
```bash
npm run dev:cli
```

## 📚 Project Structure

```
seo-tool/
├── backend/              # Express.js API server
│   ├── src/
│   │   ├── server.js
│   │   ├── config/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── .env
│
├── frontend/             # React dashboard
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── cli/                  # Command-line interface
│   ├── src/
│   │   ├── commands/
│   │   ├── bin/
│   │   └── utils/
│   └── package.json
│
├── shared/               # Shared utilities
│   └── constants.js
│
├── docs/                 # Documentation
├── vercel.json          # Vercel deployment config
├── .github/
│   └── copilot-instructions.md
└── package.json
```

## 🔧 API Endpoints

### Backlinks
- `POST /api/backlinks/generate` - Generate backlinks
- `GET /api/backlinks/analyze` - Analyze backlinks

### Keywords
- `POST /api/keywords/research` - Research keywords
- `GET /api/keywords/analysis` - Get keyword analysis

### Content
- `POST /api/content/generate` - Generate content
- `POST /api/content/optimize` - Optimize content

### Site Audit
- `POST /api/audit/site` - Perform site audit
- `GET /api/audit/report` - Get audit report

### Competitor Analysis
- `POST /api/competitor/analyze` - Analyze competitor
- `GET /api/competitor/report` - Get competitor report

### SERP Tracking
- `POST /api/serp/track` - Track SERP rankings
- `GET /api/serp/rankings` - Get current rankings

## 🚀 Deployment

### Deploy to Vercel

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/seo-marketing-tool.git
git branch -M main
git push -u origin main
```

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Set environment variables from your `.env`
   - Deploy!

## 📖 CLI Usage

```bash
# Research keywords
npx seo-cli keywords research "your keyword"

# Analyze backlinks
npx seo-cli backlinks analyze https://example.com

# Generate content
npx seo-cli content generate --topic "your topic"

# Perform site audit
npx seo-cli audit --url https://example.com

# Analyze competitors
npx seo-cli competitor analyze https://competitor.com

# Track SERP rankings
npx seo-cli serp track --keyword "your keyword"
```

## 🔑 Environment Variables

See `.env.example` for all required environment variables:
- `OPENAI_API_KEY` - OpenAI API key
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret for authentication
- `GOOGLE_API_KEY` - Google API key (for SERP tracking)

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@example.com or open an issue on GitHub.
