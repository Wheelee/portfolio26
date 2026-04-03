# Portfolio — Full Stack · AI · Data Engineer

A breathtaking, award-worthy portfolio built with React 18, TypeScript, GSAP, and pure CSS. 
Inspired by editorial fashion aesthetics (Acne Studios, Celine) merged with Apple's liquid glass design language.

![Portfolio Preview](https://via.placeholder.com/1200x630/8E8E8E/FFFFFF?text=PORTFOLIO)

## ✨ Features

- **Typography-First Design** — Oversized grotesque type, mixed weights, editorial layout
- **Glassmorphism UI** — Apple-inspired frosted glass cards with subtle depth
- **Chromatic 3D Orb** — Pure CSS spherical gradient with floating animation
- **GSAP Animations** — Scroll-triggered reveals, clip-path wipes, stagger effects
- **Custom Cursor** — Context-aware cursor that expands on interactive elements
- **Film Grain Overlay** — SVG noise filter for authentic texture
- **Scrolling Marquee** — Skills showcase band with pause-on-hover
- **Project Modal** — Full-screen takeover with spring animations
- **Responsive** — Mobile-first, works beautifully on all devices
- **Accessible** — Keyboard navigation, ARIA labels, reduced motion support

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── main.tsx                 # Entry point
├── App.tsx                  # Main app component
├── index.css                # Complete CSS system
├── data/
│   └── content.ts           # All portfolio content (TODO: customize)
├── hooks/
│   ├── useScrollAnimations.ts  # GSAP ScrollTrigger animations
│   └── useCursor.ts            # Custom cursor state
└── components/
    ├── GrainOverlay.tsx     # SVG film grain
    ├── CustomCursor.tsx     # Animated cursor
    ├── Navbar.tsx           # 4-corner fixed navigation
    ├── Marquee.tsx          # Scrolling skills band
    ├── ChromeOrb.tsx        # 3D chromatic sphere
    ├── ProjectModal.tsx     # Project detail overlay
    └── sections/
        ├── Hero.tsx         # Landing section
        ├── About.tsx        # Bio + stats
        ├── Stack.tsx        # Technical skills
        ├── Experience.tsx   # Work history
        ├── Projects.tsx     # Featured work
        ├── Formation.tsx    # Education
        └── Contact.tsx      # Contact form + socials
```

## 🎨 Customization

### 1. Personal Information
Edit `src/data/content.ts` and replace all `// TODO` items:

```typescript
export const personalInfo = {
  firstName: 'YOUR_NAME',
  lastName: 'YOUR_SURNAME',
  email: 'your@email.com',
  // ...
}
```

### 2. Projects
Add your real projects in the `projects` array:

```typescript
export const projects: Project[] = [
  {
    id: 'my-project',
    number: '001',
    title: 'PROJECT NAME',
    // ...
  }
]
```

### 3. Contact Form (Resend)
1. Create an account at [resend.com](https://resend.com)
2. Get your API key
3. Update `.env`:
```env
VITE_RESEND_API_KEY=re_your_actual_key
VITE_CONTACT_EMAIL=your@email.com
```

### 4. Colors
Modify CSS variables in `src/index.css`:

```css
:root {
  --bg: #8E8E8E;           /* Main background */
  --chrome-1: #FF6B2B;     /* Accent color */
  /* ... */
}
```

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript | Type Safety |
| Vite | Build Tool |
| GSAP + ScrollTrigger | Animations |
| Pure CSS | Styling (no Tailwind) |
| Resend | Email API |

## 📱 Responsive Breakpoints

- **1200px** — Large desktop
- **1024px** — Desktop/Tablet landscape
- **768px** — Tablet portrait
- **480px** — Mobile

## ♿ Accessibility

- Keyboard navigation support
- ARIA labels on interactive elements
- `prefers-reduced-motion` support
- Focus-visible outlines
- Screen reader friendly

## 🎬 Animation Details

| Element | Animation | Trigger |
|---------|-----------|---------|
| Hero name | Stagger reveal | Page load |
| Chrome orb | Elastic entrance | Page load |
| Section titles | Clip-path wipe | Scroll into view |
| Glass cards | Fade up + stagger | Scroll into view |
| Project cards | Subtle rotation | Scroll into view |
| Modal | Slide from bottom | Click |

## 📄 License

MIT — Feel free to use this for your own portfolio!

---

**Built with precision.** ✦
