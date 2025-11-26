# Render Deployment Guide for DigLearners Backend

This guide will help you deploy the DigLearners backend and PostgreSQL database to Render.

## Prerequisites

1. **GitHub Account** - Your code should be pushed to GitHub
2. **Render Account** - Sign up at [render.com](https://www.render.com)

---

## Step 1: Deploy Using render.yaml (Recommended)

### 1.1 Connect Repository to Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Blueprint"**
3. Connect your GitHub repository: `Telesphore-Uwabera/DigLearners`
4. Render will detect the `render.yaml` file automatically
5. Click **"Apply"** to create both the database and backend service

### 1.2 What Gets Created

- **PostgreSQL Database**: `diglearners-db`
- **Web Service**: `diglearners-backend`

The `render.yaml` file automatically configures:
- Database connection variables
- Environment variables
- Build and start commands
- Health check endpoint

### 1.3 Wait for Deployment

- First deployment takes 5-10 minutes
- Database creation: ~2-3 minutes
- Backend build and deploy: ~3-5 minutes

---

## Step 2: Manual Deployment (Alternative)

If you prefer to set up manually or the Blueprint doesn't work:

### 2.1 Create PostgreSQL Database

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"PostgreSQL"**
3. Configure:
   - **Name**: `diglearners-db`
   - **Database**: `diglearners`
   - **User**: `diglearners_user`
   - **Region**: Choose closest to your users (e.g., `Oregon`)
   - **Plan**: Free (or paid for production)
4. Click **"Create Database"**
5. **Save the connection details** (you'll see them in the dashboard)

### 2.2 Deploy Backend Service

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
   JWT_SECRET=<generate a strong random string - use Render's generate option>
   DB_DIALECT=postgres
   DB_SSL=true
   ```

5. **Link Database**:
   - Scroll to **"Add Environment Variable"**
   - Click **"Link Database"**
   - Select `diglearners-db`
   - Render will auto-populate:
     - `DB_HOST`
     - `DB_PORT`
     - `DB_NAME`
     - `DB_USER`
     - `DB_PASSWORD`

6. **Add CORS Origin** (after Netlify deployment):
   - Add environment variable:
     ```
     CORS_ORIGIN=https://your-frontend.netlify.app,https://your-admin.netlify.app
     ```
   - Replace with your actual Netlify URLs

7. Click **"Create Web Service"**

8. **Wait for deployment** (first deploy takes 5-10 minutes)

---

## Step 3: Verify Deployment

### 3.1 Check Backend Health

1. Get your backend URL from Render dashboard: `https://diglearners-backend.onrender.com`
2. Test the health endpoint:
   ```bash
   curl https://diglearners-backend.onrender.com/health
   ```
   Should return:
   ```json
   {
     "success": true,
     "message": "DigLearners Backend API is running",
     "timestamp": "...",
     "version": "1.0.0",
     "environment": "production"
   }
   ```

3. Test the API endpoint:
   ```bash
   curl https://diglearners-backend.onrender.com/api/test
   ```

### 3.2 Check Logs

1. Go to your backend service in Render
2. Click **"Logs"** tab
3. Look for:
   - `Database connection established successfully.`
   - `Database synchronized successfully.`
   - `DigLearners Backend running on http://localhost:10000`

---

## Step 4: Seed Database (Optional)

After backend is deployed, you can seed the database with initial data:

1. Go to your backend service in Render
2. Click **"Shell"** tab
3. Run:
   ```bash
   cd backend
   npm run seed
   ```

This will create:
- Admin user
- Sample teachers
- Sample students
- Sample lessons and content
- Sample classes

---

## Step 5: Update CORS After Netlify Deployment

After deploying frontend and admin to Netlify:

1. Go to Render Dashboard → Your backend service
2. Go to **"Environment"** tab
3. Add or update environment variable:
   ```
   CORS_ORIGIN=https://your-frontend.netlify.app,https://your-admin.netlify.app
   ```
4. Replace with your actual Netlify URLs (no trailing slashes)
5. Render will automatically redeploy

---

## Environment Variables Reference

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `production` |
| `PORT` | Server port | `10000` |
| `JWT_SECRET` | JWT signing secret | `(auto-generated)` |
| `DB_DIALECT` | Database type | `postgres` |
| `DB_SSL` | Enable SSL for DB | `true` |
| `DB_HOST` | Database host | `(from Render)` |
| `DB_PORT` | Database port | `(from Render)` |
| `DB_NAME` | Database name | `diglearners` |
| `DB_USER` | Database user | `diglearners_user` |
| `DB_PASSWORD` | Database password | `(from Render)` |

### Optional Variables

| Variable | Description | When to Set |
|----------|-------------|-------------|
| `CORS_ORIGIN` | Allowed origins | After Netlify deployment |
| `DATABASE_URL` | Full DB connection string | Alternative to individual DB vars |

---

## Troubleshooting

### Database Connection Errors

**Error**: `Unable to connect to the database`

**Solutions**:
1. Verify database is created and running
2. Check that database is linked to web service
3. Verify `DB_SSL=true` is set
4. Check all DB environment variables are present
5. Review Render logs for specific error messages

### Build Failures

**Error**: Build script returned non-zero exit code

**Solutions**:
1. Check that `package.json` has correct scripts
2. Verify Node.js version (should be >= 16.0.0)
3. Check Render logs for npm install errors
4. Ensure `backend/package.json` exists

### Cold Start Delays

**Issue**: First request takes 30-60 seconds

**Explanation**:
- Free tier Render services spin down after 15 minutes of inactivity
- First request after spin-down takes time to wake up
- This is normal for free tier

**Solutions**:
- Upgrade to paid plan for always-on service
- Use a service like UptimeRobot to ping your service every 10 minutes
- Accept the cold start delay (only affects first request)

### CORS Errors

**Error**: `Access to fetch at '...' from origin '...' has been blocked by CORS policy`

**Solutions**:
1. Add your Netlify URLs to `CORS_ORIGIN` environment variable
2. Ensure URLs don't have trailing slashes
3. Separate multiple URLs with commas
4. Redeploy backend after updating CORS_ORIGIN

### Health Check Failures

**Error**: Health check failed

**Solutions**:
1. Verify `/health` endpoint exists in `server.js`
2. Check that server starts successfully (check logs)
3. Verify PORT environment variable is set
4. Check for errors in application logs

---

## Database Management

### Accessing Database

1. Go to Render Dashboard → Your database
2. Click **"Connect"** tab
3. Use the connection string or individual credentials
4. Use a PostgreSQL client (pgAdmin, DBeaver, etc.) to connect

### Backup Database

1. Go to Render Dashboard → Your database
2. Click **"Backups"** tab
3. Free tier: Manual backups only
4. Paid tier: Automatic daily backups

### Reset Database

⚠️ **Warning**: This will delete all data!

1. Go to Render Dashboard → Your database
2. Click **"Settings"** → **"Delete Database"**
3. Create a new database
4. Update environment variables in backend service
5. Redeploy backend

---

## Monitoring

### View Logs

1. Go to Render Dashboard → Your backend service
2. Click **"Logs"** tab
3. View real-time logs
4. Filter by log level if needed

### Metrics

1. Go to Render Dashboard → Your backend service
2. Click **"Metrics"** tab
3. View:
   - CPU usage
   - Memory usage
   - Request count
   - Response times

---

## Cost Information

### Free Tier Limits

- **PostgreSQL**: 90 days free, then $7/month
- **Web Service**: Free with cold starts
- **Bandwidth**: 100 GB/month
- **Build time**: 750 hours/month

### Paid Tier (Recommended for Production)

- **PostgreSQL**: $7/month (persistent)
- **Web Service**: $7/month (always-on, no cold starts)
- **Better performance and reliability**

---

## Next Steps

After successful deployment:

1. ✅ Test all API endpoints
2. ✅ Seed database with initial data
3. ✅ Deploy frontend to Netlify
4. ✅ Deploy admin panel to Netlify
5. ✅ Update CORS_ORIGIN with Netlify URLs
6. ✅ Test full application flow
7. ✅ Set up monitoring (optional)
8. ✅ Configure custom domain (optional)

---

## Support

For issues:
1. Check Render logs: Dashboard → Service → **"Logs"** tab
2. Check backend logs for errors
3. Verify all environment variables are set
4. Test health endpoint
5. Review this guide's troubleshooting section

For Render-specific issues, check [Render Documentation](https://render.com/docs)

