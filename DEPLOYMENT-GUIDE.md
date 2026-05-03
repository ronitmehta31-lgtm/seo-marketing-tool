# Deployment Guide - SEO Marketing Tool

## 🚀 Option 1: Vercel + Railway (RECOMMENDED)

This is the best approach for monorepo deployment.

### Frontend on Vercel

1. Go to https://vercel.com/new
2. Import your GitHub repository
3. **Build Settings**:
   - Framework: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Environment Variables**:
   - `VITE_API_URL`: Leave blank for now, update after backend deployment
5. Deploy!

### Backend on Railway

1. Go to https://railway.app
2. Create new project
3. Deploy from GitHub
4. Select your repository
5. Select `backend` directory
6. **Environment Variables**:
   - `OPENAI_API_KEY`: your_key
   - `MONGODB_URI`: your_mongodb_uri
   - `JWT_SECRET`: random_string
   - `BACKEND_PORT`: 5000
7. Deploy!
8. Copy the Railway deployment URL
9. Go back to Vercel and update `VITE_API_URL` environment variable with the Railway URL

---

## 🚀 Option 2: Deploy Everything to Railway

### Backend

1. Create Railway project
2. Add from GitHub (select `backend` directory)
3. Add environment variables
4. Get your deployed URL (e.g., `https://seo-tool-backend.railway.app`)

### Frontend

1. Add new service to same Railway project
2. Select GitHub repo
3. Set root directory to `frontend`
4. Build Command: `npm run build`
5. Start Command: `npm run dev` or use static hosting
6. Add `VITE_API_URL` pointing to backend URL
7. Deploy!

---

## 🚀 Option 3: Vercel + Heroku

### Frontend on Vercel (Same as Option 1)

### Backend on Heroku

1. Create account at https://heroku.com
2. Create new app
3. Connect GitHub
4. Select repository
5. In Procfile, add:
```
web: cd backend && npm install && npm start
```
6. Add environment variables in Settings
7. Deploy!

---

## 📝 Recommended: Vercel (Frontend) + Railway (Backend)

**Why?**
- ✅ Free tier available
- ✅ Excellent for Node.js
- ✅ Auto-scaling
- ✅ Easy MongoDB integration
- ✅ Better for API servers

**Steps:**

1. **Deploy Frontend to Vercel**:
   ```
   - Import repo to Vercel
   - Root: frontend
   - Build: npm run build
   - Deploy
   ```

2. **Deploy Backend to Railway**:
   ```
   - Create Railway project
   - Add from GitHub
   - Select backend directory
   - Add env vars
   - Deploy
   ```

3. **Link them together**:
   ```
   - Get Railway backend URL
   - Update VITE_API_URL in Vercel env vars
   - Redeploy Vercel
   ```

---

## 🔧 Updated vercel.json

The updated `vercel.json` now properly configures CORS and rewrites for the frontend deployment.

For the **backend**, we recommend deploying separately to Railway for better performance and scalability.

---

## 📊 Comparison Table

| Feature | Vercel | Railway | Heroku |
|---------|--------|---------|--------|
| **Frontend Hosting** | ✅ Excellent | ✅ Good | ✅ Good |
| **Node.js Backend** | ⚠️ Limited | ✅ Excellent | ✅ Good |
| **Free Tier** | ✅ Yes | ✅ Yes (Credits) | ❌ No |
| **MongoDB Support** | ✅ Yes | ✅ Yes | ✅ Yes |
| **Ease of Use** | ✅ Very Easy | ✅ Easy | ✅ Easy |
| **Recommended** | ✅ For Frontend | ✅ For Backend | ⚠️ |

---

## 🚀 Quick Start

```bash
# 1. Vercel - Frontend
# Go to https://vercel.com/new
# Import repo, set root to 'frontend', deploy

# 2. Railway - Backend
# Go to https://railway.app
# Create project, add from GitHub, select 'backend', deploy

# 3. Link them
# Copy Railway URL
# Update VITE_API_URL in Vercel env vars
# Redeploy Vercel
```

Done! Your SEO tool is live! 🎉
