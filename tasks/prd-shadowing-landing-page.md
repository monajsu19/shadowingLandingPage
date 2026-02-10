# PRD: Shadowing Web App Landing Page

## Introduction

A single-page landing page for **shadowingWebApp** — a tool that helps users practice any skill by recording themselves shadowing a one-minute segment of a YouTube video, then compiling a side-by-side comparison video. The landing page follows the same section structure as [rankd.dev](https://rankd.dev/), adapted for the shadowing use case. The visual style is minimalist, warm, and inspirational, using the "Olive Garden Feast" color palette.

## Goals

- Clearly communicate what shadowingWebApp does and who it's for (general skill learners — dance, language, fitness, music, etc.)
- Capture email addresses for a pre-launch waitlist
- Convey the product's value through individual feature showcases and a personal founder story
- Establish brand identity with the Olive Garden Feast color palette and minimalist aesthetic

## Design Specifications

### Color Palette — "Olive Garden Feast"

| Name            | Hex       | Usage                                                    |
|-----------------|-----------|----------------------------------------------------------|
| Olive Leaf      | `#606c38` | Primary accent, links, highlighted text                  |
| Black Forest    | `#283618` | Headings, navbar text, footer background                 |
| Cornsilk        | `#fefae0` | Page background, card backgrounds                        |
| Light Caramel   | `#dda15e` | Secondary accent, hover states, decorative elements      |
| Copper          | `#bc6c25` | CTA buttons, attention-grabbing elements, active states  |

### Visual Style

- **Layout:** Centered single-column layout with generous whitespace
- **Hero:** Large bold headline with accent-colored keyword, subtitle below, waitlist CTA button
- **Typography:** Clean sans-serif font (Inter or similar), large hero text, muted subtitle
- **Navbar:** Simple top bar with logo/brand name, section links (Features, FAQs), login/CTA on right
- **Buttons:** Rounded, filled CTA in Copper (`#bc6c25`) with white text; secondary buttons outlined
- **Overall feel:** Minimalist, warm, inspirational — earthy tones, no clutter

## Page Sections (mirrors rankd.dev)

1. **Navbar** — Brand name, section links (Features, FAQs), "Join Waitlist" CTA button
2. **Hero** — Large headline, subtitle describing the app, primary "Join Waitlist" button + secondary "Become an early supporter" link
3. **Problem/Solution** — Empathetic hook (e.g., "Practicing alone can feel pointless... but it doesn't have to be.") with a brief line about how shadowingWebApp solves it, plus a decorative element
4. **Features** — Four individual feature showcases (not a grid — each feature gets its own row with title, description, and a visual/illustration):
   - Paste any YouTube link
   - Select a 1-minute segment
   - Record yourself shadowing
   - Side-by-side comparison
5. **Founder Section** — Avatar/photo, name, personal story about why this was built, conversational tone
6. **FAQs** — Expandable accordion with common questions
7. **Footer** — Multi-column: Product links, Legal links, Connect/social links, copyright line

## User Stories

### US-001: Set up project scaffolding
**Description:** As a developer, I need a React project (Vite) with Tailwind CSS configured using the Olive Garden Feast color palette so that all subsequent UI work uses consistent tooling and design tokens.

**Acceptance Criteria:**
- [ ] React project initialized with Vite
- [ ] Tailwind CSS installed and configured
- [ ] Custom colors defined in Tailwind config: `olive-leaf`, `black-forest`, `cornsilk`, `light-caramel`, `copper`
- [ ] Inter font loaded and set as default sans-serif
- [ ] A clean `App.tsx` renders without errors
- [ ] Typecheck passes (`tsc --noEmit`)

### US-002: Build the navbar
**Description:** As a visitor, I want a clean top navigation bar so I can see the brand name, navigate to sections, and access the waitlist CTA.

**Acceptance Criteria:**
- [ ] Navbar is fixed/sticky at top of page
- [ ] Displays brand name "shadowingWebApp" on the left in Black Forest (`#283618`)
- [ ] Navigation links: "Features", "FAQs"
- [ ] "Join Waitlist" button on the right in Copper (`#bc6c25`) with white text
- [ ] Links smooth-scroll to corresponding sections
- [ ] Responsive: collapses to hamburger menu on mobile
- [ ] Background is Cornsilk (`#fefae0`) with subtle bottom border
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-003: Build the hero section
**Description:** As a visitor, I want to immediately understand what shadowingWebApp does and join the waitlist.

**Acceptance Criteria:**
- [ ] Large bold headline (e.g., "Stop practicing alone in silence") — with an accent-colored keyword/phrase in Copper (`#bc6c25`)
- [ ] Subtitle text explaining the value proposition for general skill learners (dance, language, fitness, music, etc.)
- [ ] Primary CTA: "Join Waitlist" button in Copper with white text
- [ ] Secondary link: "Become an early supporter" with an expandable tooltip or subtle description
- [ ] Centered layout with generous vertical padding
- [ ] Background is Cornsilk (`#fefae0`)
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-004: Add waitlist email capture functionality
**Description:** As a visitor, I want to enter my email to join the waitlist so I can be notified when the app launches.

**Acceptance Criteria:**
- [ ] Clicking "Join Waitlist" in hero or navbar reveals or scrolls to an email input
- [ ] Email input field with placeholder "you@example.com"
- [ ] Basic email validation with inline error message for invalid format
- [ ] On valid submission, email saved to localStorage (key: `waitlist_emails`, JSON array)
- [ ] Success confirmation message shown (e.g., "You're on the list!")
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-005: Build the problem/solution section
**Description:** As a visitor, I want to feel understood — that the creator knows the frustration of practicing alone — before seeing the solution.

**Acceptance Criteria:**
- [ ] Empathetic headline (e.g., "Practicing alone can feel pointless...")
- [ ] Follow-up line: "But it doesn't have to be"
- [ ] Brief description of how shadowingWebApp solves this
- [ ] A decorative element (arrow, illustration, or divider) connecting to the features section
- [ ] Text in Black Forest (`#283618`), background Cornsilk (`#fefae0`)
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-006: Build the features section — individual showcases
**Description:** As a visitor, I want to see each feature of the app showcased individually with a visual, so I understand the full workflow.

**Acceptance Criteria:**
- [ ] Section with id="features" for anchor navigation
- [ ] Four feature rows, each with a title, description, and placeholder visual/illustration:
  1. "Paste any YouTube link" — paste a URL and the app loads the video
  2. "Select a 1-minute segment" — choose the exact portion to practice
  3. "Record yourself shadowing" — the app records you as you mimic the segment
  4. "Side-by-side comparison" — see your recording next to the original
- [ ] Each feature is its own distinct section/row (not a card grid)
- [ ] Alternating layout or consistent left-text/right-visual pattern
- [ ] Placeholder visuals (styled divs, simple illustrations, or mockup screenshots)
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-007: Build the founder section
**Description:** As a visitor, I want to hear the personal story behind the app to build trust and connection.

**Acceptance Criteria:**
- [ ] Avatar/photo placeholder (circle image or initial)
- [ ] Heading with founder name (e.g., "Hey, it's [Name]!")
- [ ] 2-3 paragraphs of conversational text explaining why this tool was built, the problem they experienced, and who it's for
- [ ] Warm, personal tone — not corporate
- [ ] Text in Black Forest, background Cornsilk or a subtle variant
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-008: Build the FAQs section
**Description:** As a visitor, I want answers to common questions so I can decide if this app is right for me.

**Acceptance Criteria:**
- [ ] Section with id="faqs" for anchor navigation
- [ ] Section heading "FAQs" in Black Forest (`#283618`), centered
- [ ] At least 6 expandable accordion items covering:
  - What is shadowingWebApp?
  - Who is this for?
  - How does the recording work?
  - What kinds of YouTube videos work best?
  - Is it free?
  - When does it launch?
- [ ] Click to expand/collapse; only one open at a time
- [ ] All items collapsed by default
- [ ] Expand/collapse indicator (chevron or +/-) on each question
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-009: Build the footer
**Description:** As a visitor, I want a footer with organized links and brand info.

**Acceptance Criteria:**
- [ ] Multi-column layout:
  - **Product:** Features, FAQs links
  - **Legal:** Terms of Service, Privacy Policy (placeholder links)
  - **Connect:** Social media placeholders (Twitter/X, email)
- [ ] Copyright line: "© 2026 shadowingWebApp. All rights reserved."
- [ ] Background in Black Forest (`#283618`), text in Cornsilk (`#fefae0`)
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-010: Responsive design and polish
**Description:** As a visitor on any device, I want the landing page to look great on mobile, tablet, and desktop.

**Acceptance Criteria:**
- [x] All sections fully responsive (mobile-first)
- [x] Hero text scales appropriately on mobile
- [x] Feature showcases stack vertically on mobile
- [x] FAQ accordion is touch-friendly (min 44px tap targets)
- [x] Footer columns stack on mobile
- [x] No horizontal scrolling on any viewport (320px–1440px+)
- [x] Smooth scroll behavior for all nav links
- [x] Consistent spacing between sections
- [x] Typecheck passes
- [ ] Verify in browser using dev-browser skill

## Functional Requirements

- FR-1: Single-page React application built with Vite
- FR-2: Navbar includes smooth-scroll anchor links to Features and FAQs sections
- FR-3: Navbar includes a "Join Waitlist" CTA button
- FR-4: Hero section includes primary "Join Waitlist" CTA and secondary "Become an early supporter" link
- FR-5: Email input validates for proper email format before submission
- FR-6: On valid email submission, store in localStorage and display success confirmation
- FR-7: Problem/solution section uses empathetic copy with decorative transition element
- FR-8: Features section showcases four features individually (not a card grid), each with a visual placeholder
- FR-9: Founder section displays avatar, name, and personal narrative
- FR-10: FAQs section uses accordion pattern — click to expand, only one open at a time
- FR-11: Footer has multi-column layout with Product, Legal, and Connect sections
- FR-12: All colors strictly use the Olive Garden Feast palette
- FR-13: Page is fully responsive across mobile (320px+), tablet (768px+), and desktop (1024px+)
- FR-14: Navbar is sticky and responsive (hamburger menu on mobile)

## Non-Goals

- No backend or database integration (emails stored in localStorage)
- No user authentication or accounts
- No actual video recording or YouTube integration on the landing page
- No payment processing or pricing
- No blog or content management
- No analytics integration (can be added later)
- No dark mode

## Technical Considerations

- **Framework:** React with Vite
- **Styling:** Tailwind CSS with custom color palette
- **Typography:** Inter font from Google Fonts
- **Deployment:** Static build, deployable to Vercel/Netlify
- **Accessibility:** Semantic HTML, proper heading hierarchy, keyboard-navigable accordion, WCAG AA color contrast
- **Performance:** No heavy assets; use SVG icons; lazy-load below-the-fold if needed

## Success Metrics

- Landing page loads in under 2 seconds on 3G
- Waitlist signup completes in under 10 seconds
- Page scores 90+ on Lighthouse (Performance, Accessibility, Best Practices, SEO)
- Visually consistent with Olive Garden Feast palette and rankd.dev-inspired structure

## Open Questions

- What is the final brand name? ("shadowingWebApp" is a placeholder)
- Who is the founder for the founder section? (name, photo, story)
- Should feature visuals be mockup screenshots, illustrations, or styled placeholders?
- What email service will be integrated later (Mailchimp, Resend, ConvertKit)?
