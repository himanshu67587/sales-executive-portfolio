# Sales Executive Portfolio

## Current State
New project. Only scaffold files exist (empty Motoko actor, generated bindings).

## Requested Changes (Diff)

### Add
- Full single-page portfolio website for a Sales Executive with 10+ years experience
- Hero section: name, title, intro, profile image, key stats
- About Me section: detailed personal + professional description
- Skills section: 6 skills with animated gradient progress bars
- Experience / Achievements section: timeline layout with alternating cards
- Contact Form section: name, email, message inputs + send button
- Social links: Instagram and WhatsApp
- Dark mode toggle (persisted via localStorage)
- Glassmorphism cards with backdrop blur throughout
- Blue→purple→pink gradient accent system
- Scroll-triggered fade/slide animations
- Sticky navigation with smooth scroll to sections
- Responsive layout (mobile + desktop)
- Footer with copyright and social links
- Profile image imported via ES module from src/assets/

### Modify
- Replace default App.tsx with portfolio layout

### Remove
- Default Vite/React boilerplate content

## Implementation Plan
1. Set up Tailwind with custom config (dark mode class strategy, custom colors)
2. Create component structure: Navbar, Hero, About, Skills, Experience, Contact, Footer
3. Implement dark mode toggle with useLocalStorage hook
4. Profile image imported from assets/ directory
5. Scroll animation using Intersection Observer
6. Contact form (frontend only, no backend needed)
7. Responsive grid layouts for all sections
