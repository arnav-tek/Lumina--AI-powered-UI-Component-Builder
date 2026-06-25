# Lumina AI — Premium AI-Powered UI Component Builder

Lumina is a production-ready, ultra-premium AI-powered UI Component Builder and Frontend Developer Workspace designed to help developers, designers, startups, and agencies rapidly create beautiful, production-ready UI components and page sections from natural language prompts.

Built around the clean, modern **NavyStack design system** with a weightless glassmorphism visual identity, Lumina integrates AI-assisted generation, live preview, direct code editing, database schema visualizers, and workflow controllers into a single unified developer workspace.

---

## 🎨 Visual Identity & Screenshots

### 🌐 Weightless Industrial Landing Page
![Lumina Landing Page Mockup](./public/landing.png)

### 🖥️ Full Interactive Developer Workspace
![Lumina Developer Workspace Dashboard](./public/dashboard.png)

---

## ✨ Features

- **⚡ Instant AI Compiling**: Scaffold entire React/Tailwind components from plain English descriptions. The generation engine translates prompt keywords into real, interactive, and modular layout code.
- **✨ Premium Glassmorphism UI**: High-fidelity theme designed around NavyStack design specifications (deep dark navy `#0A0E27` canvas background, `#111638` component surfaces, and `#00D4FF` active cyan highlights).
- **🔒 Protected Routes & Simulated Authentication**: Secure workspace entrance via dynamic client-side authentication checks on `/dashboard` with dynamic menu controls.
- **🛠️ Side-by-Side Editor & Live Preview**: Real-time component visualization alongside an editable code console with interactive lines numbering and HMR compiles.
- **📊 Database Schema Visualizer**: Built-in SVG-connected node workspace mapping tables, types, keys, and relational fields.
- **🧪 Interactive Sandbox Properties**: Tweak layout parameters (opacity, blur depth, dimensions) and see updates reflected on the preview in real-time.
- **📋 Copy to Clipboard Utility**: One-click actions to harvest production-ready code blocks instantly.

---

## 🛠️ Technology Stack

- **Core Framework**: Next.js 16 (Turbopack) & React 19
- **Styling System**: Tailwind CSS v4 (using custom nested utility directives)
- **Animations**: Framer Motion (page entry transitions & physics-based spring movements)
- **Form Management**: React Hook Form
- **Form Schema & Verification**: Zod
- **Icons Resource**: Lucide React (vector inline SVGs)
- **State Management**: Zustand

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js v24.x** installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/arnav-tek/Lumina--AI-powered-UI-Component-Builder.git
   cd Lumina--AI-powered-UI-Component-Builder
   ```

2. Clean install dependencies:
   ```bash
   npm install
   ```

3. Launch local development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

### Production Build

To compile and build the optimized production package:
```bash
npm run build
```

---

## 📂 Code Structure & Architecture

```
├── public/                 # Static assets and screenshots
├── src/
│   ├── app/
│   │   ├── globals.css     # Tailwind v4 theme configs & custom glassmorphism utilities
│   │   ├── layout.tsx      # Root document layout declaring .dark class
│   │   ├── page.tsx        # High-fidelity Landing Page with catalog sorting
│   │   ├── login/          # Protected Login portal with client side validation
│   │   ├── signup/         # Signup registration access request page
│   │   └── dashboard/      # Secure core engineering workspace routing panel
│   ├── components/
│   │   ├── layout/         # Shell header, layout-wrapper, and logout-ready sidebar
│   │   └── dashboard/      # Studio editor, Database schemas, workflows, and settings
│   └── lib/
│       ├── store.ts        # Workspace global state manager (Zustand)
│       └── generation.ts   # Decoupled prompt generation module
└── package.json            # Scripts and metadata
```
