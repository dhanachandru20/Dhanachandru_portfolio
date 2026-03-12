## Dhanachandru Portfolio – AI-Powered Interactive Resume

This project is a **modern, interactive developer portfolio** that showcases your skills, projects, and experience with rich visuals and an integrated AI-style assistant.  
It is built as a single-page application with smooth 3D visuals, animations, and a conversational chatbot that can answer questions about your profile.

### Features

- **Hero section with 3D background**
  - Animated `react-three-fiber` scene with a quantum tunnel effect (`Scene`, `QuantumTunnel` components).
  - Highlighted name, tagline, objective, and key stats (projects completed, skills mastered).

- **Portfolio sections**
  - `About`, `Projects`, `Skills`, and `Contact` sections rendered on the main page (`Index` route).
  - Responsive layout using Tailwind CSS and shadcn-ui primitives.

- **AI-style Chatbot**
  - Floating chatbot (`Chatbot` component) that answers questions about:
    - Skills
    - Projects
    - Education
    - Experience
    - Contact information
  - Uses predefined responses from `resumeData` and simulates typing for a conversational feel.

- **Routing & UX**
  - Client-side routing with `react-router-dom` (`/` and a `NotFound` page).
  - Global toasts (`Toaster`, `Sonner`) and tooltips via shadcn-ui.
  - Smooth animations with `framer-motion`.

### Tech Stack

- **Frontend**: React + TypeScript
- **Bundler/Dev server**: Vite
- **Styling**: Tailwind CSS, shadcn-ui components
- **3D & Graphics**: `@react-three/fiber`, `@react-three/drei`, `three`
- **State / Data**: `@tanstack/react-query` for async state, local component state via React hooks
- **Routing**: `react-router-dom`

---

## Getting Started

### Prerequisites

- **Node.js** (LTS version recommended)
- **npm** (comes with Node.js)

Verify installation:

```sh
node -v
npm -v
```

### Installation

Clone the repository and install dependencies:

```sh
git clone <YOUR_GIT_URL>
cd dhanachandru-portfolio
npm install
```

### Development

Start the Vite development server:

```sh
npm run dev
```

Then open `http://localhost:5173` in your browser.

### Build

Create a production build:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

---

## Project Structure (Overview)

- `src/main.tsx` – App entry point, mounts React to the DOM.
- `src/App.tsx` – Application shell, providers, and router.
- `src/pages/Index.tsx` – Main portfolio page (navbar, sections, chatbot).
- `src/components/sections/*` – Individual sections like `Hero`, `About`, `Projects`, `Skills`, `Contact`.
- `src/components/3d/*` – 3D scene and effects (quantum tunnel, skill/AI visuals).
- `src/components/Chatbot.tsx` – Portfolio assistant chatbot.
- `src/data/resumeData.ts` – Structured data for your personal info, stats, skills, and chatbot responses.

---

## Customization

- **Profile content**: Update `src/data/resumeData.ts` to change your name, email, tagline, objective, stats, skills, projects, and chatbot responses.
- **Styling / theme**: Adjust Tailwind config (`tailwind.config.ts`) and global styles (`src/index.css`) to tweak colors, fonts, and glow effects.
- **3D visuals**: Modify components in `src/components/3d` to change camera behavior, lighting, or effects.

You can use any IDE (VS Code, WebStorm, etc.) to edit the code locally and extend the portfolio as needed.

---

## License

You may use and modify this project for your personal portfolio or learning purposes. Add your preferred license here if you want to share or open-source it.

