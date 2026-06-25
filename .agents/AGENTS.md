# Lumina Workspace Design Guidelines & Rules

This document outlines key visual, architectural, and component conventions that MUST be followed when editing or building features in the Lumina project.

## 🎨 Spacing & Layout Discipline

1. **Absolute Grid Alignment**: Always use standard Tailwind spacing values (`p-6`, `gap-6`, `space-y-6`) to keep the layout rhythm cohesive. Never use arbitrary pixel-based spacing (e.g. `p-[19px]`).
2. **Responsive Paddings**: Ensure standard container gutters (`px-4 sm:px-6 lg:px-8`) are applied across all views.
3. **Bento Grid Structures**: Combine larger feature cards (`col-span-2` or `col-span-3`) with smaller, high-density widgets to build structured information pyramids.

## ✨ Visual Aesthetics & Polish

1. **Color Contrast & Canvas**:
   - Dark Mode background is `#030712` (deep slate/gray).
   - Component cards and popovers use `#090d16` (rich navy-slate).
   - Borders use `#1f2937` or `rgba(255, 255, 255, 0.05)` (translucent overlay) for clean separations.
   - Avoid solid default colors (e.g. `bg-blue-500` or pure `#000000`).
2. **Premium Glows & Highlights**:
   - Utilize absolute-positioned radial background gradients to represent gentle light source glows behind sections.
   - Use glassmorphism overlays: `bg-slate-950/40 backdrop-blur-md border border-white/5`.
3. **Micro-animations**:
   - Use Framer Motion for page entry transitions (e.g. spring physics `stiffness: 100`, fade-in slides).
   - Include subtle hover transitions (150ms-300ms) for scale, translation (`hover:-translate-y-0.5`), and border color shifts.

## ♿ Accessibility & Keyboard Support (WCAG 2.2 AA)

1. **Focus States**: Every interactive button, input, and link must have highly visible focus states: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`.
2. **Keyboard Navigation**: Modals, dropdowns, and switchers must support basic keyboard events (e.g., `Escape` key to close, `Arrow` keys for menu navigation).
3. **Semantic Markup & ARIA**:
   - Use proper HTML5 tags (`<nav>`, `<header>`, `<main>`, `<aside>`).
   - Icon-only interactive elements must have clear descriptive `aria-label` tags.

## 🚫 Anti-patterns to Avoid

- **No Emojis as Icons**: Use vector-based icons (`lucide-react`) exclusively.
- **No pure black backgrounds**: Avoid `#000000` canvas to reduce eye strain and look more professional.
- **No default browser focus rings**: Always override with customized theme rings.
- **No layout shift (CLS)**: Always reserve spacing or use skeletal loading loaders for asynchronous components.

## 🛠️ Technology Stack Guidelines

When developing features, always adhere to the following technology stack:
- **Core Framework & Language**: Next.js 15, TypeScript
- **Styling & UI**: Tailwind CSS, shadcn/ui, Magic UI, Aceternity UI, Framer Motion
- **Editor & Playground**: Monaco Editor, Sandpack
- **Database & ORM**: Prisma, PostgreSQL
- **Authentication**: Auth.js
- **File Uploads**: UploadThing
- **State Management**: Zustand
- **Form Handling & Validation**: React Hook Form, Zod
- **Services**: Stripe (Payments), Resend (Emails)
