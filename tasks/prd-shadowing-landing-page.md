# PRD: Shadowing Web App Landing Page

## Introduction

A single-page landing page for **shadowingWebApp** — a tool that helps language learners practice pronunciation and gestures by recording themselves shadowing a one-minute segment of a YouTube video, then compiling a side-by-side comparison video. The landing page serves as a pre-launch waitlist collection page, designed to generate interest and capture early signups. The visual style is minimalist, warm, and inspirational, inspired by the Rankd UI layout, using the "Olive Garden Feast" color palette.

## Goals

- Clearly communicate what shadowingWebApp does and who it's for (language learners)
- Capture email addresses for a pre-launch waitlist
- Convey the product's value through a visual "How it works" walkthrough
- Establish brand identity with the Olive Garden Feast color palette and minimalist aesthetic
- Answer common questions via a FAQ section

## Design Specifications

### Color Palette — "Olive Garden Feast"

| Name            | Hex       | Usage                                                    |
|-----------------|-----------|----------------------------------------------------------|
| Olive Leaf      | `#606c38` | Primary accent, buttons, links, highlighted text         |
| Black Forest    | `#283618` | Headings, navbar text, footer background                 |
| Cornsilk        | `#fefae0` | Page background, card backgrounds                        |
| Light Caramel   | `#dda15e` | Secondary accent, hover states, decorative elements      |
| Copper          | `#bc6c25` | CTA buttons, attention-grabbing elements, active states  |

### Visual Style (inspired by Rankd screenshot)

- **Layout:** Centered single-column layout with generous whitespace
- **Hero:** Large bold headline with accent-colored keyword, subtitle below, email input + CTA button
- **Typography:** Clean sans-serif font (e.g., Inter or similar), large hero text, muted subtitle
- **Navbar:** Simple top bar with logo/brand name, section links (Features, FAQ), minimal styling
- **Buttons:** Rounded, filled CTA in Copper (`#bc6c25`) with white text; secondary buttons outlined
- **Overall feel:** Minimalist, warm, inspirational — earthy tones, no clutter

## User Stories

### US-001: Set up project scaffolding
**Description:** As a developer, I need a React project (Vite) with Tailwind CSS configured using the Olive Garden Feast color palette so that all subsequent UI work uses consistent tooling and design tokens.

**Acceptance Criteria:**
- [ ] React project initialized with Vite
- [ ] Tailwind CSS installed and configured
- [ ] Custom colors defined in `tailwind.config.js`: `olive-leaf`, `black-forest`, `cornsilk`, `light-caramel`, `copper`
- [ ] A clean `App.tsx` renders without errors
- [ ] Typecheck passes (`tsc --noEmit`)

### US-002: Build the navbar
**Description:** As a visitor, I want a clean top navigation bar so I can see the brand name and navigate to page sections.

**Acceptance Criteria:**
- [ ] Navbar is fixed/sticky at top of page
- [ ] Displays brand name "shadowingWebApp" on the left in Black Forest (`#283618`)
- [ ] Navigation links on the right: "Features", "How it Works", "FAQ"
- [ ] Links smooth-scroll to corresponding sections
- [ ] Responsive: collapses to hamburger menu on mobile
- [ ] Background is Cornsilk (`#fefae0`) with subtle bottom border
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-003: Build the hero section
**Description:** As a visitor, I want to immediately understand what shadowingWebApp does and sign up for the waitlist so I can be notified at launch.

**Acceptance Criteria:**
- [ ] Large bold headline (e.g., "Master any language by **shadowing real videos**") — the accent phrase in Olive Leaf (`#606c38`) or Copper (`#bc6c25`)
- [ ] Subtitle text in muted tone explaining the value proposition for language learners
- [ ] Email input field with placeholder "you@example.com"
- [ ] "Join waitlist" CTA button in Copper (`#bc6c25`) with white text, rounded
- [ ] Layout matches Rankd inspiration: centered, generous vertical padding, clean typography
- [ ] Email input has basic validation (valid email format)
- [ ] On submit, email is stored (localStorage for now, backend integration later)
- [ ] Success message shown after signup
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-004: Build the features section
**Description:** As a visitor, I want to see the key features of the app so I understand exactly what it offers.

**Acceptance Criteria:**
- [ ] Section heading: "Features"
- [ ] Four feature cards displayed in a grid (2x2 on desktop, stacked on mobile):
  1. **Paste any YouTube link** — paste a URL and the app loads the video
  2. **Select a 1-minute segment** — choose the exact portion to practice
  3. **Record yourself shadowing** — the app records you as you mimic the segment
  4. **Side-by-side comparison** — see your recording next to the original to compare
- [ ] Each card has an icon/illustration, title, and short description
- [ ] Cards use Cornsilk (`#fefae0`) background with subtle shadow or border
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-005: Build the "How it Works" section
**Description:** As a visitor, I want a step-by-step visual walkthrough so I can quickly grasp the workflow.

**Acceptance Criteria:**
- [ ] Section heading: "How it Works"
- [ ] Three or four numbered steps displayed horizontally (vertically on mobile):
  1. Paste a YouTube link
  2. Select a 1-minute segment
  3. Record yourself shadowing
  4. Compare side-by-side
- [ ] Each step has a number badge (using Copper or Olive Leaf), a title, and a brief description
- [ ] Steps are connected by a line or arrow to show flow
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-006: Build the FAQ section
**Description:** As a visitor, I want answers to common questions so I can decide if this app is right for me.

**Acceptance Criteria:**
- [ ] Section heading: "FAQ"
- [ ] Accordion-style expandable Q&A items (click to expand/collapse)
- [ ] At least 5 FAQ items covering:
  - What is shadowingWebApp?
  - Who is this for?
  - How does shadowing help with language learning?
  - What kinds of YouTube videos work best?
  - Is it free? / When does it launch?
- [ ] Collapsed by default; only one open at a time
- [ ] Uses Black Forest text, Cornsilk background
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-007: Build the footer
**Description:** As a visitor, I want a simple footer with brand info and links.

**Acceptance Criteria:**
- [ ] Footer background in Black Forest (`#283618`), text in Cornsilk (`#fefae0`)
- [ ] Displays brand name, copyright, and year
- [ ] Optional: links to social media placeholders or contact email
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-008: Responsive design and polish
**Description:** As a visitor on any device, I want the landing page to look great and function correctly on mobile, tablet, and desktop.

**Acceptance Criteria:**
- [ ] All sections are fully responsive (mobile-first approach)
- [ ] Hero section stacks vertically on mobile with appropriately sized text
- [ ] Feature cards stack to single column on mobile
- [ ] "How it Works" steps stack vertically on mobile
- [ ] FAQ accordion works correctly on touch devices
- [ ] No horizontal scrolling on any viewport
- [ ] Smooth scroll behavior for nav links
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

## Functional Requirements

- FR-1: The page must be a single-page React application built with Vite
- FR-2: The navbar must include smooth-scroll anchor links to each section (Features, How it Works, FAQ)
- FR-3: The hero section must include an email input and "Join waitlist" CTA button
- FR-4: Email input must validate for proper email format before submission
- FR-5: On valid email submission, store the email in localStorage and display a success confirmation message
- FR-6: The features section must display four feature cards describing the app's core capabilities
- FR-7: The "How it Works" section must display a sequential step-by-step walkthrough with visual connectors
- FR-8: The FAQ section must use an accordion pattern — click to expand, click again to collapse — with only one item open at a time
- FR-9: The page must be fully responsive across mobile (320px+), tablet (768px+), and desktop (1024px+)
- FR-10: All colors must strictly use the Olive Garden Feast palette defined in Tailwind config
- FR-11: The navbar must be sticky and responsive (hamburger menu on mobile)

## Non-Goals

- No backend or database integration (emails stored in localStorage for now)
- No user authentication or accounts
- No actual video recording or YouTube integration on the landing page
- No payment processing or pricing tiers
- No blog or content management
- No analytics integration (can be added later)
- No dark mode

## Technical Considerations

- **Framework:** React with Vite for fast development and build
- **Styling:** Tailwind CSS with custom color palette configured in `tailwind.config.js`
- **Typography:** Use Inter font (from Google Fonts) or similar clean sans-serif
- **Deployment:** Static build, deployable to Vercel/Netlify
- **Accessibility:** Semantic HTML, proper heading hierarchy, keyboard-navigable accordion, sufficient color contrast (verify Cornsilk text on Olive Leaf/Copper backgrounds meets WCAG AA)
- **Performance:** No heavy assets; use SVG icons for feature cards; lazy-load below-the-fold sections if needed

## Success Metrics

- Landing page loads in under 2 seconds on 3G
- Waitlist signup flow completes in under 10 seconds (paste email, click, see confirmation)
- Page scores 90+ on Lighthouse for Performance, Accessibility, Best Practices, and SEO
- Visually consistent with the Olive Garden Feast palette and minimalist Rankd-inspired aesthetic

## Open Questions

- What is the final brand name? ("shadowingWebApp" is used as a placeholder — should it be more polished?)
- Should there be a secondary CTA like "Become an early supporter" (as seen in the Rankd inspiration)?
- Should the hero include a product mockup/screenshot or illustration, or stay text-only?
- What email service will be integrated later for the waitlist (e.g., Mailchimp, Resend, ConvertKit)?
