# SATYA.OS

Personal developer portfolio for **Satya** — AI Engineer / Product Engineer / Creative Developer.  
Combines an authentic **Windows XP Luna** desktop experience (`>= 1024px`), **editorial scrapbook photography**, structured **engineering case studies** for 11 documented projects, a fast-scanning **Recruiter Mode** (`/recruiter`), and a dedicated **mobile interface** (`< 1024px`).

## Tech Stack
- **Next.js 16** (App Router, Turbopack, static prerendering)
- **React 19** & **TypeScript**
- **Tailwind CSS 4**
- **Motion** (reduced-motion safe)
- **Lucide React**

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (desktop OS / mobile UI), `http://localhost:3000/recruiter`, or `http://localhost:3000/projects/dayslip`.

## Verification Scripts

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint
npm run build       # Production build (18+ static routes)
```

## Customizing Content & Assets
- **Profile, LinkedIn URL, Resume flag & gallery**: `src/data/profile.ts`
- **All 11 projects & case studies**: `src/data/projects.ts`
- **Skills toolbox (5 categories)**: `src/data/skills.ts`
- **Chronological Build Log entries**: `src/data/buildLog.ts`
- **Image, video & resume replacement guide**: `ASSET_GUIDE.md`

## Deployment (Vercel)

1. Push this repository to GitHub (optional for CLI deploys, recommended for CI):
   ```bash
   git remote add origin https://github.com/<your-user>/satya-os.git
   git push -u origin main
   ```
2. Deploy to **Vercel** as a new project (`satya-os`):
   ```bash
   npx vercel --prod
   ```
3. Optional environment variable: set `NEXT_PUBLIC_SITE_URL` if attaching a custom domain (see `.env.example`). On standard `.vercel.app` deployments, `VERCEL_PROJECT_PRODUCTION_URL` is resolved automatically via `src/lib/site.ts`.
