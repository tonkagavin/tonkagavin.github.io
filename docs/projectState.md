# Project State Baseline (`tonkagavin.github.io`)

Last updated: 2026-12-09

## 1. Architecture Pattern
- **Pattern**: Layered / Component-based Single-Page Application (`src/data/portfolioData.ts` -> `src/components/*` -> `src/app.tsx`).
- **Justification**: Simplest pattern for a static GitHub Pages portfolio with no custom backend API.

## 2. Requirements Baseline
- **Business**: Present Gavin McKay's AI & Software Engineering portfolio at `gavinmckay.dev` / `tonkagavin.github.io`.
- **Functional**: 4-tab SPA (`Home`, `School Projects`, `Personal Projects`, `Résumé`), NC State Tuffy Wolf artwork on School Projects, downloadable resumes (PDF, DOCX, TXT, MD), and EmailJS-backed contact form.
- **Non-Functional**: Responsive (`375px` to `1440px+`), WCAG AA contrast & keyboard navigation, `prefers-reduced-motion` support, zero TypeScript/ESLint errors.

## 3. CI Pipeline
- `.github/workflows/deploy.yml`: Runs on `push` to `main` and `pull_request` (`lint`, `test`, `build`, `npm audit --audit-level=high`). Deploys `./dist` to GitHub Pages only on `main` push.

## 4. Test Setup
- **Runner**: Vitest (`vitest.config.ts`) + `jsdom` + `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom`.
- **Suite**: `src/__tests__/portfolio.test.tsx` (unit, integration, and acceptance tests).

## 5. Threat Model (STRIDE Baseline)
- **Spoofing / Tampering**: Mitigated via HTTPS on GitHub Pages and `rel="noopener noreferrer"` on external links.
- **Information Disclosure**: No hardcoded secrets; EmailJS keys injected via `VITE_EMAILJS_*` environment variables.
- **Denial of Service**: Client-side submit lock while EmailJS request is in flight; EmailJS service-side rate limiting.
- **Elevation of Privilege**: N/A (static client-only app).

## 6. Privacy Baseline
- No analytics cookies, no third-party trackers, no PII logged to console.
- Contact form is strictly opt-in user submission forwarded via EmailJS.

## 7. Risk Register
- **EmailJS env vars missing in local/preview builds**: Mitigated by graceful error message directing visitors to `mailto:gavinmckay2022@gmail.com`.
- **Resume file drift**: All 4 formats (`PDF`, `DOCX`, `TXT`, `MD`) live in `public/` and are referenced from `src/data/portfolioData.ts`.
