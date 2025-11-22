# Deployment Checklist

Use this checklist before deploying to production.

## Pre-Deployment

### Backend
- [ ] `.env` file is created with production `DATABASE_URL`
- [ ] `DATABASE_URL` connection string is tested and working
- [ ] `PORT` is set (or using platform default)
- [ ] `FRONTEND_URL` is set for CORS (if needed)
- [ ] Dependencies are installed (`npm install`)
- [ ] Server starts successfully (`npm start`)
- [ ] API endpoints are accessible

### Frontend
- [ ] `.env.production` or platform environment variables are set
- [ ] `REACT_APP_API_URL` points to production backend
- [ ] Dependencies are installed (`npm install`)
- [ ] Build succeeds (`npm run build`)
- [ ] Build folder is generated correctly

### Security
- [ ] `.env` files are in `.gitignore` (not committed)
- [ ] No hardcoded credentials in code
- [ ] Database connection uses SSL (for cloud databases)
- [ ] CORS is configured for production frontend URL
- [ ] HTTPS is enabled (required for production)

### Database
- [ ] Production database is created and accessible
- [ ] Database connection is tested
- [ ] Tables will be created automatically (or migration run)
- [ ] Database backups are configured (if needed)

## Platform-Specific

### Vercel (Frontend)
- [ ] Project connected to GitHub
- [ ] Environment variable `REACT_APP_API_URL` is set
- [ ] Build command: `npm run build`
- [ ] Output directory: `build`

### Netlify (Frontend)
- [ ] Site connected to GitHub
- [ ] Build command: `npm install && npm run build`
- [ ] Publish directory: `build`
- [ ] Environment variable `REACT_APP_API_URL` is set

### Heroku (Backend)
- [ ] Heroku app created
- [ ] PostgreSQL addon added
- [ ] `DATABASE_URL` is set (auto-set by Heroku)
- [ ] `Procfile` is in root (if deploying from root)
- [ ] Buildpacks are configured

### Railway (Full Stack)
- [ ] Backend service configured
- [ ] Frontend service configured
- [ ] PostgreSQL service added
- [ ] Environment variables set for both services
- [ ] Root directories set correctly

## Post-Deployment

- [ ] Backend API is accessible
- [ ] Frontend loads without errors
- [ ] Frontend can connect to backend
- [ ] Can create todos
- [ ] Can update todos
- [ ] Can delete todos
- [ ] Can mark todos as complete
- [ ] No console errors in browser
- [ ] CORS errors are resolved
- [ ] HTTPS is working
- [ ] Performance is acceptable

## Testing Production

1. **Test API directly:**
   ```bash
   curl https://your-backend.com/api/todos
   ```

2. **Test from browser console:**
   ```javascript
   fetch('https://your-backend.com/api/todos')
     .then(r => r.json())
     .then(console.log)
   ```

3. **Test full flow:**
   - Create todo
   - Mark as complete
   - Edit todo
   - Delete todo
   - Refresh page (data persists)

## Troubleshooting

### Common Issues

**CORS Errors:**
- Set `FRONTEND_URL` in backend environment variables
- Update CORS configuration in `server.js`

**Environment Variables Not Working:**
- Frontend: Must start with `REACT_APP_` and rebuild
- Backend: Restart server after changes

**Build Fails:**
- Check Node.js version (should be 14+)
- Clear `node_modules` and reinstall
- Check for syntax errors

**Database Connection Fails:**
- Verify connection string format
- Check database is accessible from hosting platform
- Ensure SSL is enabled for cloud databases

## Rollback Plan

If deployment fails:
1. Revert to previous working commit
2. Check error logs
3. Fix issues locally
4. Test locally
5. Redeploy

## Monitoring

After deployment, monitor:
- Application logs
- Error rates
- Response times
- Database connection status
- User feedback

