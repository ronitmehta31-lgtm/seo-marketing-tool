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

## GitHub Repository Setup

1. Create a new repository on GitHub at github.com/new
2. Name it: `seo-marketing-tool`
3. Add description: "Comprehensive SEO marketing automation tool with AI capabilities"
4. Choose your visibility (Public/Private)
5. Do NOT initialize with README, .gitignore, or license (we have them)
6. Copy the repository URL
7. Replace the URL in the commands above

## Vercel Deployment Setup

1. Visit https://vercel.com and sign in with GitHub
2. Click "New Project"
3. Select "Import Git Repository"
4. Search for and select your `seo-marketing-tool` repository
5. Configure project:
   - **Framework**: Other (Monorepo with Node.js)
   - **Build Command**: `npm run build`
   - **Output Directory**: `frontend/dist`
6. Add Environment Variables:
   - `OPENAI_API_KEY`: Your OpenAI API key
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Generate a secure random string
   - `GOOGLE_API_KEY`: Your Google API key (optional)
   - `VITE_API_URL`: Set to your Vercel production URL after deployment
7. Click "Deploy"

## Environment Variables for Vercel

After initial deployment, go to Project Settings → Environment Variables and add:
- Production: Set all environment variables
- Preview: Same as production
- Development: Same as production (for local testing)

## GitHub Secrets (Optional - for CI/CD)

Add these to your GitHub repository Settings → Secrets:
- `MONGODB_URI`
- `OPENAI_API_KEY`
- `JWT_SECRET`
- `GOOGLE_API_KEY`

This allows automated deployments to Vercel.
