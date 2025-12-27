# CPA Network Dashboard - Deployment & Error Handling Guide

## 🚀 Quick Start for Production Deployment

### Step 1: Pre-Deployment Checklist
- [ ] Test locally: `bun run dev`
- [ ] Test WebSocket: Check port 3001 is running
- [ ] Test database: Verify data persists correctly
- [ ] Check for environment errors: Review console logs
- [ ] Set environment variables in Vercel/Railway
  - `DATABASE_URL` - Required for production
  - `NEXT_PUBLIC_API_URL` - Optional, for external API

### Step 2: Deploy to Vercel

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Production deployment"
git remote add origin YOUR_GITHUB_REPO
git push -u origin main

# 2. Go to vercel.com and import repository

# 3. Set Environment Variables
# In Vercel project settings:
DATABASE_URL=postgresql://user:password@host:5432/dbname

# 4. Deploy!
```

### Step 3: Post-Deployment Verification

After deploying to Vercel, you may encounter errors. This is normal!

## 🛠️ Common Deployment Errors & Solutions

### Error 1: "Cannot find package 'socket.io'"

**Cause:** WebSocket service dependencies not installed.

**Solution:**
1. In development (locally):
   ```bash
   cd mini-services/cpa-ws-service
   rm -rf node_modules bun.lock
   bun install
   ```

2. In production (Vercel):
   - This error won't occur because WebSocket service runs separately
   - Real-time updates may not work in free Vercel tier
   - Consider using Railway for full stack deployment

### Error 2: "Cannot find module '@/components/ui/alert'"

**Cause:** Missing shadcn/ui component.

**Solution:**
```bash
# Ensure alert component exists
ls src/components/ui/alert.tsx

# If not, create it using:
bunx shadcn@latest add alert
```

### Error 3: Database Connection Failed

**Cause:** DATABASE_URL not set correctly or database service down.

**Solutions:**

**For Vercel:**
1. Go to project settings → Environment Variables
2. Add `DATABASE_URL` with PostgreSQL connection string
3. Redeploy: Vercel will reapply variables

**Example DATABASE_URL formats:**

PostgreSQL (Railway/Neon/Supabase):
```
postgresql://user:password@host:5432/dbname
```

For SQLite (development only):
```
file:./db/custom.db
```

### Error 4: Prisma Client Initialization Failed

**Cause:** Prisma client not generated for database schema.

**Solution:**
```bash
# Regenerate Prisma client
bunx prisma generate

# Push schema to database
bun run db:push
```

### Error 5: WebSocket Connection Failed

**Cause:** WebSocket service not running or blocked by firewall.

**Solutions:**

**Development:**
```bash
# Check if WebSocket service is running
ps aux | grep "bun --hot index.ts"

# Check logs
tail -f mini-services/cpa-ws-service/ws.log

# Start if not running
cd mini-services/cpa-ws-service
bun run dev
```

**Production:**
- WebSocket may not work on free Vercel tier
- Use Railway for full stack deployment
- Real-time updates are optional - dashboard still works without them

### Error 6: API Route Not Found (404)

**Cause:** Incorrect API endpoint path.

**Common Issues & Solutions:**

1. **Wrong Path:**
   - ❌ `/api/stats` (missing trailing slash in some configs)
   - ✅ `/api/stats?period=today`

2. **File Not Created:**
   - Ensure route file exists: `src/app/api/stats/route.ts`

3. **Case Sensitivity:**
   - Next.js App Router is case-sensitive
   - Check file and folder names exactly

### Error 7: Network Request Failed

**Cause:** CORS issue or service not running.

**Solutions:**

**Check API is accessible:**
```bash
# Test stats endpoint
curl http://localhost:3000/api/stats?period=today

# Test networks endpoint
curl http://localhost:3000/api/networks

# Test postback endpoint
curl "http://localhost:3000/api/postback?network=clickdealer&api_key=test&external_id=123&subid=test&revenue=2.50&country=US&status=approved"
```

**If endpoints fail:**
1. Check if Next.js dev server is running
2. Review `dev.log` for errors
3. Restart dev server: `bun run dev`

## 🔧 Debugging Tips

### View Server Logs

**Development:**
```bash
# Next.js dev server logs
tail -f dev.log

# WebSocket service logs
tail -f mini-services/cpa-ws-service/ws.log
```

**Production (Vercel):**
1. Go to Vercel project
2. Click "Logs"
3. Select "Build" or "Server" logs
4. Filter by error level

### Browser Console

1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Look for 404, 500, or CORS errors

### Environment Variables

**Check if variables are set:**

**Next.js:**
```typescript
// In any API route
console.log('DATABASE_URL:', process.env.DATABASE_URL)
console.log('NODE_ENV:', process.env.NODE_ENV)
```

**Vercel:**
1. Project Settings → Environment Variables
2. Verify all variables are present
3. Values should NOT be quoted

## 📊 Error Pages Overview

### 404 Page Not Found
**Location:** `/not-found.tsx`
**Triggers:**
- User visits non-existent route
- URL mistyping
- Deleted pages

**Features:**
- Friendly error message
- Helpful suggestions
- Navigation back to dashboard
- Quick links to common pages

### 500 Internal Server Error
**Location:** `/error.tsx`
**Triggers:**
- Unhandled exceptions
- Database errors
- API failures
- Runtime errors

**Error Types:**
- `deployment` - Vercel/Railway deployment issues
- `database` - Database connection/query errors
- `network` - Network/Internet issues
- `api` - API request failures
- `authentication` - Invalid credentials
- `websocket` - WebSocket connection failures

**Features:**
- Type-specific error messages
- Troubleshooting steps
- Status code display
- Action buttons (refresh, back)
- Support links
- Debug info in development

### React Error Boundary
**Location:** `src/components/error-boundary.tsx`
**Triggers:**
- Component rendering errors
- State management issues
- Unhandled promise rejections
- JavaScript exceptions

**Features:**
- Catches all component errors
- Displays user-friendly error message
- Logs errors for debugging
- Provides recovery options
- Prevents white screen of death

## 🚀 Production Deployment Guide

### Option 1: Vercel (Recommended for Frontend)

**Pros:**
- Best Next.js integration
- Fast global CDN
- Automatic HTTPS
- Easy deployments
- Free tier available

**Cons:**
- SQLite doesn't persist (use PostgreSQL)
- WebSocket limited in free tier
- Serverless functions (limits)

**Steps:**

1. **Prepare for Deployment**
   ```bash
   # 1. Clean build artifacts
   rm -rf .next
   
   # 2. Test build locally
   bun run build
   
   # 3. Verify no build errors
   ```

2. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Deploy to Vercel"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/cpa-dashboard.git
   git push -u origin main
   ```

3. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import GitHub repository
   - Select Framework: Next.js
   - Keep default settings
   - Click "Deploy"

4. **Configure Environment Variables**
   - After deployment, go to project settings
   - Add `DATABASE_URL` (use PostgreSQL from Railway/Neon/Supabase)
   - Add any other required variables
   - Redeploy to apply changes

**Common Vercel Errors:**

**Error:** "Build failed - Module not found"
- **Cause:** Dependency not in package.json
- **Fix:** Run `bun install` and push again

**Error:** "Build failed - Prisma generate"
- **Cause:** Prisma schema issues
- **Fix:** Run `bunx prisma generate` locally first

**Error:** "Runtime error - PrismaClient did not initialize"
- **Cause:** Prisma client not generated
- **Fix:** Add post-build script or use Railway

### Option 2: Railway (Recommended for Full Stack)

**Pros:**
- Includes PostgreSQL database
- Supports WebSocket
- Persistent file system
- Full environment control
- Free tier with good limits

**Cons:**
- Smaller CDN
- Slower cold starts
- Less popular than Vercel

**Steps:**

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   # or
   bun install -g @railway-cli
   ```

2. **Login and Deploy**
   ```bash
   railway login
   railway init
   railway up
   ```

3. **Railway Will:**
   - Install dependencies
   - Setup PostgreSQL database
   - Generate Prisma client
   - Push database schema
   - Build Next.js app
   - Deploy WebSocket service
   - Provide domain URLs

**Common Railway Errors:**

**Error:** "Deployment failed - Build timeout"
- **Cause:** Build taking too long
- **Fix:** Optimize dependencies, use Railway cache

**Error:** "Database connection failed"
- **Cause:** DATABASE_URL not set
- **Fix:** Railway auto-generates DATABASE_URL, verify in dashboard

### Option 3: Netlify

**Pros:**
- Easy drag-and-drop deployment
- Free tier available
- Good for static sites
- Automatic HTTPS

**Cons:**
- No built-in PostgreSQL
- WebSocket support limited
- Serverless functions

**Steps:**

1. **Prepare**
   ```bash
   # Create netlify.toml
   cat > netlify.toml << 'EOF'
   [build]
     command = "bun run build"
     publish = ".next"
   
   [[plugins]]
     package = "@netlify/plugin-nextjs"
   EOF
   ```

2. **Push to GitHub**
   (Same as Vercel)

3. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - "Add new site" → "Import from GitHub"
   - Select repository
   - Deploy!

### Option 4: Render

**Pros:**
- Good free tier limits
- Persistent file system
- WebSocket support
- Built-in PostgreSQL

**Cons:**
- Slower build times
- No auto-HTTPS on custom domains

**Steps:**

1. **Push to GitHub**
   (Same as Vercel)

2. **Deploy to Render**
   - Go to [render.com](https://render.com)
   - "New +" → "Web Service"
   - Connect GitHub
   - Configure:
     - Build: `bun install && bun run build`
     - Start: `bun start`
     - Runtime: Docker
   - Deploy!

## 🌐 Post-Deployment Checklist

### Immediate Checks (After Deployment)

- [ ] Page loads without errors
- [ ] Dashboard displays correctly
- [ ] Settings page is accessible
- [ ] API endpoints respond correctly
- [ ] No console errors in browser
- [ ] Environment variables are set
- [ ] Database connects successfully

### Functional Checks

- [ ] Can view statistics (revenue, EPC, clicks, leads)
- [ ] Can view recent clicks
- [ ] Can view recent leads
- [ ] Can filter by date
- [ ] Can access Sub ID reports
- [ ] Can add/edit/delete networks
- [ ] Postback URL is generated
- [ ] Copy to clipboard works

### Integration Checks

- [ ] Postback endpoint responds correctly
- [ ] Can test postback manually
- [ ] API key validation works
- [ ] Network CRUD operations work

### Real-Time Checks (if WebSocket is deployed)

- [ ] WebSocket connects successfully
- [ ] Live indicator shows green
- [ ] New clicks appear automatically
- [ ] New leads appear automatically
- [ ] No WebSocket errors in console

### Production-Specific Checks

- [ ] Uses PostgreSQL (not SQLite)
- [ ] DATABASE_URL points to production database
- [ ] No hardcoded localhost URLs
- [ ] API keys are in environment variables
- [ ] Error pages display correctly
- [ ] Custom domain (if applicable) works

## 🎯 Best Practices for Production

### 1. Environment Variables
- Never commit `.env` file
- Use environment variables for all secrets
- Test with staging environment first
- Document all required variables

### 2. Error Handling
- Always use try-catch in async functions
- Provide meaningful error messages
- Log errors for debugging
- Display user-friendly error pages

### 3. Database
- Use PostgreSQL for production
- Implement connection pooling
- Add database indexes for performance
- Regular backups (if not using managed database)

### 4. API Security
- Validate all input parameters
- Implement rate limiting
- Use HTTPS in production
- Sanitize database queries (Prisma handles this)

### 5. Monitoring
- Set up error tracking (Sentry, LogRocket)
- Monitor database performance
- Track API response times
- Set up uptime monitoring

### 6. Performance
- Optimize images (use Next.js Image)
- Implement caching strategies
- Use Next.js middleware when appropriate
- Lazy load components when possible

## 🆘 Support & Resources

### Documentation Files
1. **QUICK_START.md** - Quick installation guide
2. **CPA_README.md** - Main feature documentation
3. **CPA_INTEGRATION_GUIDE.md** - CPA network integration
4. **DEPLOYMENT_GUIDE.md** - Free hosting deployment
5. **PRODUCTION_GUIDE.md** - This file (advanced deployment)

### External Resources
- **Vercel Docs:** https://vercel.com/docs
- **Railway Docs:** https://docs.railway.app
- **Next.js Docs:** https://nextjs.org/docs
- **Prisma Docs:** https://www.prisma.io/docs
- **Socket.io Docs:** https://socket.io/docs/

### Getting Help

**If you encounter an issue:**
1. Check error pages for guidance
2. Review browser console logs
3. Check deployment platform logs
4. Search existing issues on GitHub
5. Create new issue with details:
   - Platform (Vercel/Railway/Netlify)
   - Error message
   - Steps to reproduce
   - Browser and OS
   - Console logs (if applicable)

---

**Remember:** Deployment issues are normal! The key is systematic debugging and patience. Follow the troubleshooting steps, and you'll be live in no time! 🚀
