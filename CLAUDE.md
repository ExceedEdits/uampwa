# UAMPWA — University Portal PWA

Hosted on GitHub Pages.

## Rules
- No JS frameworks — vanilla only
- Tailwind via CDN only — no build step, no PostCSS
- Target: iOS Safari 15+ and Android Chrome 90+
- Every new file added to the project MUST be added to the `CACHE_ASSETS` array in `service-worker.js`
- Use `env(safe-area-inset-bottom)` for bottom nav padding (iOS notch/home bar)
- All sections live in `index.html` — no separate HTML files
- Increment `CACHE_NAME` version string (e.g. `portal-uam-v2`) whenever cached assets change

## Structure
```
UAMPWA/
├── index.html          # Single-page app — all 5 sections here
├── manifest.json       # PWA manifest
├── service-worker.js   # Cache-first offline strategy
├── CLAUDE.md
├── css/
│   └── style.css       # Custom styles beyond Tailwind
├── js/
│   └── app.js          # Navigation logic, data, render functions, SW registration
└── icons/
    ├── icon-192.png    # Required for Android install + apple-touch-icon
    └── icon-512.png    # Required for splash screen
```

## Sections (index.html)
| Section ID     | Nav label     |
|----------------|---------------|
| sec-inicio     | Início        |
| sec-carteirinha| Carteirinha   |
| sec-notas      | Notas         |
| sec-horarios   | Horários      |
| sec-avisos     | Avisos        |

## PWA Checklist (before deploying)
- [ ] `manifest.json` has `start_url`, `display: standalone`, `theme_color`, both icon sizes
- [ ] `service-worker.js` CACHE_ASSETS includes every file
- [ ] `index.html` has `apple-mobile-web-app-capable` meta tag
- [ ] Icons at `icons/icon-192.png` and `icons/icon-512.png` are actual PNG files
- [ ] Site served over HTTPS (GitHub Pages handles this)
