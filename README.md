# NexaVerse Technologies — website

A marketing site for an IT services and AI solutions company. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons. "NexaVerse Technologies" is a placeholder brand.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` in production. Canonical URLs, Open Graph tags and the sitemap all use it.

## Structure

```
app/                 routes (one folder per page; [slug] = detail templates)
  api/contact/       contact-form endpoint (server-side validation)
components/
  chat/              ChatWidget + RouteChatWidget
  layout/            Header (mega-menu, mobile menu), Footer, PreFooterCTA, ScrollProgress, BackToTop, CookieBanner
  home/              Home page sections
  sections/          shared cards (case study, blog)
  ui/                design-system primitives (Button, Reveal, Counter, Marquee, TiltCard, Accordion, …)
config/
  chatAgents.ts      route → chat agent mapping (the only place agent IDs live)
  site.ts            company name, contact details, navigation
data/                all page copy: services, AI, industries, case studies, blog, careers, about, contact
lib/                 SEO helper, utilities
```

Content lives in `data/`. To add a case study or blog post, add an object to its array. The list page, detail page and sitemap all update automatically.

## Chat widget

Each page can load its own chat agent. Agent IDs are kept only in **`config/chatAgents.ts`**:

```ts
export const AGENTS = {
  agent1: "cmw0mo6ql02w9ld0ia73u4ep6",
  agent2: "cmwlpe8bn1dfapg0ib1eiiapr",
  agent3: "cmvxid5ys01mcpd0irjr8dzs6",
} as const;

export const chatAgentByRoute: Record<string, string> = {
  "/": AGENTS.agent1,             // Home
  "/ai-solutions": AGENTS.agent2, // AI & Generative AI Solutions
  "/contact": AGENTS.agent3,      // Contact Us
};
```

### Adding a new embed snippet

Say you are given:

```html
<script src="https://wisdom.ai-signity.com/embed/widget.js" data-agent-id="NEW_AGENT_ID" async></script>
```

1. Copy the value of `data-agent-id` (`NEW_AGENT_ID`) into `AGENTS`, e.g. `agent4: "NEW_AGENT_ID",`.
2. Map a route to it with one line in `chatAgentByRoute`, e.g. `"/careers": AGENTS.agent4,`.

You don't touch any page component. To move a page to a different agent, change its one line. To remove a page's widget, delete its line. Routes that aren't listed load no widget. If the script URL itself ever changes, update `CHAT_WIDGET_SRC` in the same file.

### How it works

- `RouteChatWidget` is mounted once in `app/layout.tsx`. It looks up the current route and renders `<ChatWidget key={agentId} agentId=… />`.
- `ChatWidget` adds the script (`src`, `data-agent-id`, `async`) to `document.body` after the page becomes idle, so it never blocks rendering.
- On unmount, `ChatWidget` removes:
  - the script
  - every node the widget created (ids start with `wai-<agentId>`)
  - the widget's `<style>` tags

  A small MutationObserver also removes DOM that a just-unmounted agent adds late, for example after a fast navigation. You never see two widgets or the wrong agent.
- **Layout contract** (`app/globals.css`): the widget owns the right edge of the screen. The back-to-top button sits bottom-left. Below `lg`, the cookie banner sits under the header. On `lg` and up, it sits bottom-left and stops before the 340px teaser zone.

## Content to replace before launch

| What | Where |
|---|---|
| Logo mark and wordmark | `components/layout/Logo.tsx`, `app/icon.svg` |
| Company name, URL, email, phone, address, social links | `config/site.ts` |
| Client logos (currently text placeholders) | `data/home.ts` → `clients`, rendered in `components/home/LogoMarquee.tsx` |
| Stats, testimonials (placeholder people) | `data/home.ts` |
| Team names, roles and photos (currently initials) | `data/about.ts` → `team`; add images in `public/team/` and swap the tile in `app/about/page.tsx` |
| Culture gallery photos | `data/about.ts` → `culture`, tiles in `app/about/page.tsx` |
| Partner and certification badges (only ones you hold) | `data/about.ts` → `partners` |
| Case studies, metrics, project imagery (gradient placeholders) | `data/caseStudies.ts`, `components/sections/CaseStudyCard.tsx` |
| Blog posts and cover images | `data/blog.ts`, `components/sections/BlogCard.tsx` |
| Job openings | `data/careers.ts` |
| Offices, map location | `data/contact.ts`, map `bbox`/`marker` in `app/contact/page.tsx` |
| Newsletter provider | TODO in `components/ui/NewsletterForm.tsx` |
| Contact form delivery (CRM or email) | TODO in `app/api/contact/route.ts` |
| Job applications (ATS) | TODO in `app/careers/JobsBoard.tsx` |
| Open Graph image | add `app/opengraph-image.png` |

## Accessibility and performance notes

- Skip link, landmark regions and labelled navigation are in place. Visible focus rings appear on every interactive element.
- Menus and the apply modal trap focus and close with Esc.
- Forms show inline errors, linked to their fields with `aria-describedby`.
- `prefers-reduced-motion` is respected in Framer Motion (`MotionConfig reducedMotion="user"`) and in CSS (marquee, float and pulse are turned off). Counters jump straight to their final values.
- Visuals are CSS and SVG with no image downloads. Fonts load through `next/font`. The chat script loads when the browser is idle.

## Known external issue

The widget's `GET /api/embed/visitor/<agentId>` request fails a CORS preflight: the server doesn't allow the `ngrok-skip-browser-warning` request header. The chat still renders and works. Visitor tracking needs that header allowed in the widget backend's `Access-Control-Allow-Headers`. This is a server-side fix, not something to change in this codebase.
