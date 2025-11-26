# Quick Deployment Guide

## 🚀 Deploy in 3 Steps

### 1. Backend on Render (with PostgreSQL)

1. **Create PostgreSQL Database**:
   - Go to [Render Dashboard](https://dashboard.render.com)
   - New → PostgreSQL
   - Name: `diglearners-db`
   - Save connection details

2. **Deploy Backend**:
   - New → Web Service
   - Connect GitHub repo: `Telesphore-Uwabera/DigLearners`
   - Settings:
     - Root Directory: `backend`
     - Build: `npm ci`
     - Start: `npm start`
   - Link the PostgreSQL database
   - Add environment variables (see `DEPLOYMENT.md` for full list)
   - Deploy!

3. **Get Backend URL**: `https://diglearners-backend.onrender.com`

### 2. Frontend on Netlify

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. New site → Import from GitHub
3. Select repo: `Telesphore-Uwabera/DigLearners`
4. Settings:
   - Base directory: `frontend`
   - Build command: `npm install && npm run build`
   - Publish directory: `dist` (auto-detected from `frontend/netlify.toml`)
5. Add environment variable:
   - `VITE_API_URL` = `https://diglearners-backend.onrender.com/api`
6. Deploy!

### 3. Admin on Netlify

1. In Netlify, create another site
2. Same repo, but:
   - Base directory: `admin`
   - Build command: `npm install && npm run build`
   - Publish directory: `dist` (auto-detected from `admin/netlify.toml`)
3. Same environment variable:
   - `VITE_API_URL` = `https://diglearners-backend.onrender.com/api`
4. Deploy!

## ✅ Done!

Your apps are now live:
- Frontend: `https://your-frontend.netlify.app`
- Admin: `https://your-admin.netlify.app`
- Backend: `https://diglearners-backend.onrender.com`

## 📝 Important Notes

- **Backend URL**: Update `VITE_API_URL` in both Netlify sites with your actual Render backend URL
- **CORS**: Add your Netlify URLs to backend `CORS_ORIGIN` environment variable
- **Database**: Free Render PostgreSQL expires after 90 days (upgrade to keep data)

For detailed instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

