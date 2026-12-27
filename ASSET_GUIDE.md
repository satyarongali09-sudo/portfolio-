# SATYA.OS — Asset Replacement Guide

This guide explains where every image, video, and document belongs, recommended dimensions and aspect ratios, and how to swap placeholders without editing component code.

---

## Directory Structure

```text
public/
├── images/
│   ├── profile/
│   │   └── satya-main.jpg                 # ACTIVE — Hero portrait (uploaded dithered B&W)
│   ├── scrapbook/
│   │   ├── scrapbook-01.jpg               # ACTIVE — Candid night side-profile
│   │   ├── scrapbook-02.jpg               # ACTIVE — Overhead crowd candid
│   │   └── scrapbook-03.jpg               # ACTIVE — Scrapbook collage (rotated upright 1599×899)
│   ├── about/
│   │   └── desk-placeholder.svg           # PLACEHOLDER — Workspace / desk candid
│   └── projects/
│       ├── dayslip/
│       │   ├── hero.svg                   # PLACEHOLDER — DaySlip web yearly squares
│       │   └── desktop-sync.svg           # PLACEHOLDER — Windows floating widget & sync
│       ├── tapmenu/
│       │   ├── hero.svg                   # PLACEHOLDER — TapMenu QR + KDS + POS overview
│       │   └── kds-pos.svg                # PLACEHOLDER — Multi-tenant workflow diagram
│       ├── schoolride/
│       │   ├── hero.svg                   # PLACEHOLDER — Route map & role workflows
│       │   └── route-safety.svg           # PLACEHOLDER — Safety handover & offline queue
│       ├── truelabel/
│       │   ├── hero.svg                   # PLACEHOLDER — Barcode scan & decoded nutrition
│       │   └── scanner.svg                # PLACEHOLDER — ZXing + Open Food Facts pipeline
│       └── experiments/
│           ├── generative.svg             # PLACEHOLDER — Generative art & 3D stories preview
│           └── cv-handcricket.svg         # PLACEHOLDER — Hand Cricket Omegle CRT preview
├── videos/                                # Empty — drop .mp4 / .webm demo clips here
└── resume/                                # Empty — drop satya-resume.pdf here
```

---

## Recommended Aspect Ratios & Dimensions

| Asset Slot | Aspect Ratio | Recommended Size | Format | Notes |
| --- | --- | --- | --- | --- |
| `public/images/profile/satya-main.jpg` | `3:4` | `1200×1600` | JPG / WebP | Used in Boot Login, Hero Welcome, About, Recruiter Mode |
| `public/images/scrapbook/scrapbook-01.jpg` | `3:4` | `1200×1600` | JPG / WebP | Candid portrait for About scrapbook & mobile swipe gallery |
| `public/images/scrapbook/scrapbook-02.jpg` | `3:4` | `1200×1600` | JPG / WebP | Secondary candid photo |
| `public/images/scrapbook/scrapbook-03.jpg` | `16:9` | `1600×900` | JPG / WebP | Landscape collage (already rotated upright) |
| `public/images/about/desk-placeholder.svg` | `3:2` | `1200×800` | PNG / JPG / WebP | Optional desk, laptop, or notebook photo |
| `public/images/projects/*/*.svg` | `5:3` | `1600×960` | PNG / WebP | Crisp product screenshots (avoid heavy JPEG compression) |
| `public/videos/<slug>-demo.mp4` | `16:9` | `1280×720` or `1920×1080` | MP4 (H.264) / WebM | Keep under 15 MB for fast web playback |
| `public/resume/satya-resume.pdf` | A4 / Letter | Single or 2-page PDF | PDF | Keep under 2 MB |

---

## How to Replace Placeholders

1. **Same filename swap (zero code changes)**:
   If replacing an `.svg` placeholder with a `.png` or `.webp`, save the new file in the same folder and update its path in `src/data/projects.ts` (or `src/data/profile.ts` for About/profile photos).
2. **Adding more scrapbook photos**:
   Drop files into `public/images/scrapbook/` and add an entry to `PROFILE.gallery` in `src/data/profile.ts`.
3. **Adding demo videos**:
   Drop an `.mp4` or `.webm` into `public/videos/` (for example `public/videos/dayslip-demo.mp4`), then set `demoVideoUrl: "/videos/dayslip-demo.mp4"` on the matching project in `src/data/projects.ts`.
4. **Adding your resume PDF**:
   Save your PDF directly at `public/resume/satya-resume.pdf` and flip `hasResumePdf: true` in `src/data/profile.ts`. The Resume window, Recruiter Mode, and Terminal `resume` command will automatically enable the embedded viewer and download button.
5. **Updating your LinkedIn URL**:
   Open `src/data/profile.ts` and set `linkedinUrl: "https://www.linkedin.com/in/your-handle"` and `linkedinConfigured: true`. Never put a LinkedIn settings URL here.

---

## Note on Source Reference Images

Only your 4 personal photos (1 main portrait + 3 scrapbook images) were copied into `public/images/`. The 3 desktop/collage reference screenshots you shared were used purely for visual direction and were **not** placed in `public/`.
