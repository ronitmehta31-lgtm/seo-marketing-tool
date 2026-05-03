# Git Configuration for SEO Marketing Tool

Run these commands from the project root to initialize git:

```bash
git init
git add .
git commit -m "Initial commit: SEO marketing automation tool"
git remote add origin https://github.com/yourusername/seo-marketing-tool.git
git branch -M main
git push -u origin main
```

## GitHub Repository Setup ✅

Repository created successfully at: https://github.com/ronitmehta31-lgtm/seo-marketing-tool

Code has been pushed to GitHub main branch.

## 🚀 Recommended Deployment: Vercel (Frontend) + Railway (Backend)

This is the best approach for your monorepo architecture.

### Frontend on Vercel

1. Visit https://vercel.com/new
2. Sign in with GitHub
3. Select `seo-marketing-tool` repository
4. Configure:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variables:
   - `VITE_API_URL`: Leave blank initially
6. Click "Deploy"

### Backend on Railway

1. Visit https://railway.app
2. Create new project
3. "Deploy from GitHub"
4. Select your `seo-marketing-tool` repository
5. In Service settings:
   - **Root Directory**: `backend`
   - **Start Command**: `npm start`
6. Add Environment Variables:
   - `OPENAI_API_KEY`: Your OpenAI API key
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Generate a secure random string
   - `GOOGLE_API_KEY`: Your Google API key (optional)
   - `BACKEND_PORT`: 5000
7. Deploy and copy the Railway URL

### Link Frontend & Backend

1. Go back to Vercel project settings
2. Environment Variables
3. Update/Add `VITE_API_URL`: `https://your-railway-backend-url.railway.app`
4. Redeploy the frontend

## Alternative: All on Railway

- Deploy both frontend and backend on Railway
- See [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) for detailed instructions

## Environment Variables Needed

Backend requires:
- `OPENAI_API_KEY` - OpenAI API key
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secure random string
- `GOOGLE_API_KEY` - (optional) Google API key
- `BACKEND_PORT` - 5000

Frontend requires:
- `VITE_API_URL` - Backend URL
