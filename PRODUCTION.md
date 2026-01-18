# Production Deployment Checklist

**Repository:** https://github.com/onceageekaf/ttos.git  
**Hosting:** Vercel

## Pre-Deployment

### Environment Variables (Vercel Dashboard)
1. Go to your Vercel project dashboard
2. Navigate to Settings → Environment Variables
3. Add the following variables for **Production** environment:
   - `RESEND_API_KEY` - Your Resend API key from https://resend.com/api-keys
   - `RESEND_FROM_EMAIL` - Verified domain email (e.g., `noreply@yourdomain.com`)
     - ⚠️ **Important:** Use a verified domain email, not `onboarding@resend.dev` for production

### Resend Configuration
- [ ] Verify your domain in Resend dashboard (https://resend.com/domains)
- [ ] Add DNS records (SPF, DKIM, DMARC) for email deliverability
- [ ] Test email sending from Resend dashboard
- [ ] Ensure domain is verified before going live

### Build & Test Locally
- [ ] Run `npm run build` successfully
- [ ] Run `npm run lint` - no errors
- [ ] Run `npm run type-check` - no errors
- [ ] Test all forms (Contact Us, Join Waitlist) locally
- [ ] Verify emails are being sent correctly
- [ ] Test on mobile devices
- [ ] Test on different browsers

## Deployment to Vercel

### First Time Setup
1. Connect repository to Vercel:
   - Go to https://vercel.com/new
   - Import repository: `onceageekaf/ttos`
   - Vercel will auto-detect Next.js settings

2. Configure environment variables (see above)

3. Deploy:
   - Push to `main` branch triggers automatic deployment
   - Or manually deploy from Vercel dashboard

### Updating Production
1. Push changes to `main` branch:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```
2. Vercel automatically builds and deploys
3. Check deployment status in Vercel dashboard

### Vercel Settings to Verify
- [ ] Framework Preset: Next.js
- [ ] Build Command: `npm run build` (auto-detected)
- [ ] Output Directory: `.next` (auto-detected)
- [ ] Install Command: `npm install` (auto-detected)
- [ ] Node.js Version: 18.x or higher

## Post-Deployment

### Immediate Checks
- [ ] Visit production URL and verify site loads
- [ ] Test contact form submission
- [ ] Test waitlist form submission
- [ ] Verify emails are received at ash@ttos.ai
- [ ] Check Vercel function logs for any errors
- [ ] Monitor Resend dashboard for email delivery rates

### Vercel Monitoring
- [ ] Check Vercel Analytics (if enabled)
- [ ] Review Function Logs in Vercel dashboard
- [ ] Monitor API route performance metrics
- [ ] Set up Vercel Speed Insights (optional)

## Security Checklist

- [x] Environment variables are not exposed in client-side code
- [x] API routes have proper error handling
- [x] Security headers configured in `next.config.ts`
- [ ] Rate limiting considered (may need to add via Vercel Edge Config or middleware)
- [ ] CORS configured if needed (currently not required for same-origin requests)

## Performance

- [x] Images optimized (AVIF/WebP)
- [x] Compression enabled
- [x] Static assets cached properly (handled by Vercel)
- [ ] Consider enabling Vercel Edge Caching for static pages

## Monitoring & Alerts

### Recommended Setup
- [ ] Set up Vercel deployment notifications
- [ ] Configure Resend webhook for email delivery events
- [ ] Set up error tracking (e.g., Sentry integration with Vercel)
- [ ] Monitor API route performance in Vercel dashboard

### Useful Vercel Features
- **Analytics:** Enable in Vercel dashboard for traffic insights
- **Speed Insights:** Enable for Core Web Vitals monitoring
- **Logs:** Check Function Logs for API route debugging
- **Deployments:** Review deployment history and rollback if needed

## Troubleshooting

### Common Issues

**Emails not sending:**
1. Check `RESEND_API_KEY` is set correctly in Vercel
2. Verify `RESEND_FROM_EMAIL` is a verified domain
3. Check Vercel Function Logs for error messages
4. Verify Resend API key has correct permissions

**Build failures:**
1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in `package.json`
3. Verify Node.js version compatibility

**Environment variables not working:**
1. Ensure variables are set for **Production** environment
2. Redeploy after adding new variables
3. Check variable names match exactly (case-sensitive)

## Quick Deploy Commands

```bash
# Check status
git status

# Commit changes
git add .
git commit -m "Production ready"

# Push to trigger deployment
git push origin main

# Check deployment status
# Visit: https://vercel.com/your-project/deployments
```
