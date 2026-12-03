# NexaVerse site — where we left off (2026-12-02)

## Done
- **Stack:** Next.js 15 (App Router), React 19, TypeScript **5.9** (pinned: TS 7 breaks Next's `@/` path resolution), Tailwind 3.4, Framer Motion 12, lucide-react 1.x (it has no brand icons, so social icons are inline SVGs in `components/layout/SocialIcon.tsx`; renamed icons are aliased in `components/ui/Icon.tsx`).
- **All 9 pages, plus detail templates, build cleanly** (`npm run build`, 31 routes): `/`, `/about`, `/services`, `/ai-solutions`, `/industries`, `/case-studies`, `/case-studies/[slug]`, `/blog`, `/blog/[slug]`, `/careers`, `/contact`, 404, sitemap, robots, `/api/contact`.
- **Content** lives in `data/*.ts`. Site and nav live in `config/site.ts`. SEO helper: `lib/seo.ts`.
- **Global:** sticky blur header with a Services mega-menu, mobile slide-in menu, pre-footer CTA (hidden on /contact), footer with newsletter, scroll progress bar, back-to-top button, cookie banner, `MotionConfig reducedMotion="user"`.
- **Chat widget:**
  - Agent IDs: `config/chatAgents.ts` (`chatAgentByRoute`).
  - Component: `components/chat/ChatWidget.tsx`.
  - Mounted once per route in the layout via `components/chat/RouteChatWidget.tsx` (`usePathname`, `key={agentId}`).
  - Cleanup removes the script and every `#wai-<agentId>*` node and widget `<style>`. A MutationObserver removes DOM a retired agent adds late.
  - **Verified in headless Chrome:** the correct agent shows on `/`, `/ai-solutions` and `/contact`; none shows on other pages; rapid navigation leaves nothing behind.
- **Floating layout:** CSS vars in `app/globals.css`. Back-to-top sits bottom-left. Below `lg` the cookie banner sits under the header; on `lg`+ it sits bottom-left, clear of the 340px teaser zone. **Verified:** no overlaps at 1366/1024/800/375px.

## Last changes (rebuilt, but not yet re-screenshotted)
- Desktop nav now appears from `xl`, because it wrapped at 1024px; below `xl` the hamburger menu is used.
- Removed the white gap above the footer on /contact (footer `mt` removed; pre-footer CTA has `py`).

## Still to do
1. Review the full-page screenshots from the smoke test (`/tmp/.../scratchpad/e2e/pages-test.mjs`, which uses puppeteer-core with `/usr/bin/google-chrome`). Fix any visual issues.
2. Write **README.md**:
   - setup and scripts
   - project structure
   - "Chat widget" section: paste a new embed snippet → copy its `data-agent-id` into `AGENTS` → add the route to `chatAgentByRoute`
   - "Content to replace" list: logos in `data/home.ts` clients and `components/layout/Logo.tsx`; team photos in `data/about.ts`; partner badges; case study and blog visuals (gradient placeholders); offices and map bbox in `app/contact/page.tsx`; testimonials; `site.url`/email/phone in `config/site.ts`; newsletter TODO in `components/ui/NewsletterForm.tsx`; CRM TODO in `app/api/contact/route.ts`; ATS TODO in `app/careers/JobsBoard.tsx`.
3. Optional: run a Lighthouse audit.

## Known external issue (not in this codebase)
The widget's `/api/embed/visitor/<id>` call fails CORS: the backend doesn't allow the `ngrok-skip-browser-warning` header. Chat still renders. This needs fixing on the wisdom.ai-signity.com server.

## Run
`npm install && npm run dev` (or `npm run build && npm start`).
