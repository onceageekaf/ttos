# ttOS - Technology Transfer Operating System

AI-powered infrastructure for global tech transfer.

## Getting Started

### Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_POSTHOG_KEY` - PostHog analytics key (optional)
- `NEXT_PUBLIC_POSTHOG_HOST` - PostHog host URL (default: https://us.i.posthog.com)

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

The project is configured for optimal production deployment with:
- Static page generation
- Image optimization (AVIF/WebP)
- Compression enabled
- React Strict Mode
- Vercel Analytics integration

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- PostHog Analytics
- Vercel Analytics 
