# Deployment Guide for DigLearners

This guide explains how to deploy the DigLearners platform:
- **Frontend** → Netlify
- **Admin Panel** → Netlify (separate site)
- **Backend + Database** → Render

## Prerequisites

1. **GitHub Account** - Your code should be pushed to GitHub
2. **Netlify Account** - Sign up at [netlify.com](https://www.netlify.com)
3. **Render Account** - Sign up at [render.com](https://www.render.com)

---

## Step 1: Deploy Backend to Render

### 1.1 Create PostgreSQL Database

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"PostgreSQL"**
3. Configure:
   - **Name**: `diglearners-db`
   - **Database**: `diglearners`
   - **User**: `diglearners_user`
   - **Region**: Choose closest to your users
   - **Plan**: Free (or paid for production)
4. Click **"Create Database"**
5. **Save the connection details** (you'll need them later)

### 1.2 Deploy Backend Service

1. In Render Dashboard, click **"New +"** → **"Web Service"**
2. Connect your GitHub repository: `Telesphore-Uwabera/DigLearners`
3. Configure:
   - **Name**: `diglearners-backend`
   - **Region**: Same as database
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm ci`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid for production)

4. **Add Environment Variables**:
   ```
   NODE_ENV=production
   PORT=10000
   JWT_SECRET=<generate a strong random string>
   DB_DIALECT=postgres
   DB_HOST=<from database connection string>
   DB_PORT=<from database connection string>
   DB_NAME=diglearners
   DB_USER=diglearners_user
   DB_PASSWORD=<from database connection string>
   DB_SSL=true
   ```

5. **Link Database**:
   - Scroll to **"Add Environment Variable"**
   - Click **"Link Database"**
   - Select `diglearners-db`
   - Render will auto-populate DB connection vars

6. Click **"Create Web Service"**

7. **Wait for deployment** (first deploy takes 5-10 minutes)

8. **Get your backend URL**: `https://diglearners-backend.onrender.com`
   - Note: Free tier has cold starts (first request may take 30-60 seconds)

### 1.3 Seed Database (Optional)

After backend is deployed, you can seed the database:

1. Go to your backend service in Render
2. Click **"Shell"** tab
3. Run:
   ```bash
   cd backend
   npm run seed
   ```

---

## Step 2: Deploy Frontend to Netlify

### 2.1 Create Frontend Site

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect to GitHub and select `Telesphore-Uwabera/DigLearners`
4. Configure:
   - **Branch to deploy**: `main`
   - **Base directory**: `frontend`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `dist` (relative to base directory)

   **Note**: The `frontend/netlify.toml` file is already configured, so Netlify should auto-detect these settings. If not, set them manually.

5. **Add Environment Variable**:
   - Go to **"Site settings"** → **"Environment variables"**
   - Add:
     ```
     VITE_API_URL=https://diglearners-backend.onrender.com/api
     ```
   - Replace with your actual Render backend URL

6. Click **"Deploy site"**

7. **Get your frontend URL**: `https://<random-name>.netlify.app`
   - You can customize the domain in **"Site settings"** → **"Domain management"**

---

## Step 3: Deploy Admin Panel to Netlify

### 3.1 Create Admin Site

1. In Netlify Dashboard, click **"Add new site"** → **"Import an existing project"**
2. Connect to the **same GitHub repository**: `Telesphore-Uwabera/DigLearners`
3. Configure:
   - **Branch to deploy**: `main`
   - **Base directory**: `admin`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `dist` (relative to base directory)

   **Note**: The `admin/netlify.toml` file is already configured, so Netlify should auto-detect these settings. If not, set them manually.

4. **Add Environment Variable**:
   - Go to **"Site settings"** → **"Environment variables"**
   - Add:
     ```
     VITE_API_URL=https://diglearners-backend.onrender.com/api
     ```
   - Use the same backend URL as frontend

5. Click **"Deploy site"**

6. **Get your admin URL**: `https://<random-name>.netlify.app`
   - You can customize the domain in **"Site settings"** → **"Domain management"**

---

## Step 4: Update CORS Settings (Backend)

After deploying frontend and admin, update backend CORS to allow your Netlify domains:

1. Go to Render Dashboard → Your backend service
2. Go to **"Environment"** tab
3. Add environment variable:
   ```
   CORS_ORIGIN=https://your-frontend.netlify.app,https://your-admin.netlify.app
   ```

4. Update `backend/server.js` to use this:
   ```javascript
   const corsOptions = {
     origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000', 'http://localhost:3001'],
     credentials: true
   }
   app.use(cors(corsOptions))
   ```

5. Redeploy backend (Render auto-deploys on git push)

---

## Step 5: Test Your Deployment

### Test Backend
```bash
curl https://diglearners-backend.onrender.com/health
```

### Test Frontend
- Visit your Netlify frontend URL
- Try logging in with test credentials

### Test Admin
- Visit your Netlify admin URL
- Try logging in with admin credentials

---

## Environment Variables Summary

### Backend (Render)
```
NODE_ENV=production
PORT=10000
JWT_SECRET=<your-secret>
DB_DIALECT=postgres
DB_HOST=<from-render>
DB_PORT=<from-render>
DB_NAME=diglearners
DB_USER=diglearners_user
DB_PASSWORD=<from-render>
DB_SSL=true
CORS_ORIGIN=https://frontend.netlify.app,https://admin.netlify.app
```

### Frontend (Netlify)
```
VITE_API_URL=https://diglearners-backend.onrender.com/api
```

### Admin (Netlify)
```
VITE_API_URL=https://diglearners-backend.onrender.com/api
```

---

## Troubleshooting

### Backend Issues

**Cold Start Delays**:
- Free tier Render services spin down after 15 minutes of inactivity
- First request after spin-down takes 30-60 seconds
- Consider upgrading to paid plan for always-on service

**Database Connection Errors**:
- Verify all DB environment variables are set correctly
- Check that database is linked to web service
- Ensure `DB_SSL=true` for Render PostgreSQL

**CORS Errors**:
- Make sure `CORS_ORIGIN` includes your Netlify URLs
- Check that URLs don't have trailing slashes

### Frontend/Admin Issues

**API Connection Errors**:
- Verify `VITE_API_URL` is set correctly in Netlify
- Check that backend URL is accessible
- Rebuild site after changing environment variables

**404 Errors on Routes**:
- Netlify should auto-redirect to `index.html` (configured in `netlify.toml`)
- If not working, check redirect rules in Netlify dashboard

---

## Custom Domains

### Netlify Custom Domain
1. Go to **"Site settings"** → **"Domain management"**
2. Click **"Add custom domain"**
3. Follow instructions to configure DNS

### Render Custom Domain
1. Go to your service → **"Settings"** → **"Custom Domain"**
2. Add your domain
3. Configure DNS as instructed

---

## Production Checklist

- [ ] Backend deployed and health check passing
- [ ] Database seeded with initial data
- [ ] Frontend deployed and accessible
- [ ] Admin panel deployed and accessible
- [ ] CORS configured correctly
- [ ] Environment variables set in all services
- [ ] Custom domains configured (optional)
- [ ] SSL certificates active (automatic on Netlify/Render)
- [ ] Test all login flows
- [ ] Test API endpoints
- [ ] Monitor error logs

---

## Support

For issues:
1. Check Render logs: Dashboard → Service → **"Logs"** tab
2. Check Netlify logs: Dashboard → Site → **"Deploys"** → Click deploy → **"Deploy log"**
3. Check browser console for frontend errors
4. Verify all environment variables are set correctly

---

## Cost Estimate (Free Tier)

- **Render PostgreSQL**: Free (limited to 90 days, then $7/month)
- **Render Web Service**: Free (with cold starts)
- **Netlify**: Free (100GB bandwidth/month, 300 build minutes/month)

**Total**: $0/month (free tier) or ~$7/month (with persistent database)

---

## Next Steps

1. Set up monitoring (optional)
2. Configure backups for database
3. Set up CI/CD for automatic deployments
4. Add custom domains
5. Upgrade to paid plans for production use

