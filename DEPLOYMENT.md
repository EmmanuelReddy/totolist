# Deployment Guide

This guide covers deploying the Todo Application to various platforms.

## Table of Contents
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Environment Variables](#environment-variables)
- [Platform-Specific Guides](#platform-specific-guides)

---

## Backend Deployment

### Prerequisites
- Node.js 14+ installed
- PostgreSQL database (Supabase, Heroku Postgres, Railway, etc.)
- Git repository

### Steps

1. **Set Environment Variables**
   - Copy `backend/env.example` to `backend/.env`
   - Update `DATABASE_URL` with your production database connection string
   - Set `PORT` (usually provided by hosting platform)

2. **Install Dependencies**
   ```bash
   cd backend
   npm install --production
   ```

3. **Start Server**
   ```bash
   npm start
   ```

### Recommended Platforms
- **Heroku**: Easy PostgreSQL integration
- **Railway**: Simple deployment with database
- **Render**: Free tier available
- **Vercel**: Serverless functions
- **DigitalOcean App Platform**: Full control

---

## Frontend Deployment

### Prerequisites
- Backend API deployed and accessible
- Node.js 14+ for building

### Steps

1. **Set Environment Variables**
   - Copy `frontend/.env.example` to `frontend/.env.production`
   - Set `REACT_APP_API_URL` to your production backend URL
   ```bash
   REACT_APP_API_URL=https://your-backend-api.com/api
   ```

2. **Build the Application**
   ```bash
   cd frontend
   npm install
   npm run build
   ```

3. **Deploy the `build` folder**

### Recommended Platforms
- **Vercel**: Best for React apps (automatic deployments)
- **Netlify**: Easy setup with continuous deployment
- **GitHub Pages**: Free hosting for static sites
- **AWS S3 + CloudFront**: Scalable solution

---

## Environment Variables

### Backend (.env)
```env
PORT=5000
DATABASE_URL=postgresql://user:password@host:port/database
```

### Frontend (.env.production)
```env
REACT_APP_API_URL=https://your-backend-api.com/api
```

**Important**: 
- Frontend environment variables must start with `REACT_APP_`
- Rebuild frontend after changing environment variables
- Never commit `.env` files to Git

---

## Platform-Specific Guides

### Deploying to Vercel (Frontend)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Set Environment Variable**
   - Go to Vercel Dashboard → Project Settings → Environment Variables
   - Add: `REACT_APP_API_URL` = `https://your-backend.com/api`

4. **Redeploy** after adding environment variables

### Deploying to Heroku (Backend)

1. **Install Heroku CLI**
   ```bash
   # Download from heroku.com
   ```

2. **Login and Create App**
   ```bash
   heroku login
   heroku create your-app-name
   ```

3. **Add PostgreSQL**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set DATABASE_URL=$(heroku config:get DATABASE_URL)
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

### Deploying to Railway (Full Stack)

1. **Connect GitHub Repository**
   - Go to railway.app
   - Click "New Project" → "Deploy from GitHub"

2. **Add PostgreSQL Service**
   - Click "+ New" → "Database" → "Add PostgreSQL"

3. **Configure Backend Service**
   - Add service from GitHub
   - Set root directory: `backend`
   - Add environment variable: `DATABASE_URL` (auto-provided by Railway)

4. **Configure Frontend Service**
   - Add another service from GitHub
   - Set root directory: `frontend`
   - Add environment variable: `REACT_APP_API_URL` = `https://your-backend.railway.app/api`
   - Build command: `npm run build`
   - Start command: `npx serve -s build`

### Deploying to Render (Full Stack)

#### Backend:
1. Create new "Web Service"
2. Connect GitHub repository
3. Set:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add PostgreSQL database
5. Add environment variable: `DATABASE_URL` (from database connection string)

#### Frontend:
1. Create new "Static Site"
2. Connect GitHub repository
3. Set:
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `build`
4. Add environment variable: `REACT_APP_API_URL`

---

## GitHub Actions CI/CD (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd backend && npm install
      - run: cd backend && npm test # if you have tests
      # Add deployment steps for your platform

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd frontend && npm install
      - run: cd frontend && npm run build
      # Add deployment steps for your platform
```

---

## Post-Deployment Checklist

- [ ] Backend is accessible and returns data from `/api/todos`
- [ ] Frontend can connect to backend API
- [ ] CORS is configured correctly (backend allows frontend domain)
- [ ] Environment variables are set correctly
- [ ] Database connection is working
- [ ] HTTPS is enabled (required for production)
- [ ] Error handling is working properly

---

## Troubleshooting

### CORS Errors
If you see CORS errors, update `backend/server.js`:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000'
}));
```

### Environment Variables Not Working
- Frontend: Must start with `REACT_APP_` and rebuild after changes
- Backend: Restart server after changing `.env`

### Database Connection Issues
- Verify connection string format
- Check database is accessible from hosting platform
- Ensure SSL is enabled for cloud databases (Supabase, etc.)

---

## Security Notes

1. **Never commit `.env` files** - They're in `.gitignore`
2. **Use environment variables** for all sensitive data
3. **Enable HTTPS** in production
4. **Use strong database passwords**
5. **Keep dependencies updated** (`npm audit`)

