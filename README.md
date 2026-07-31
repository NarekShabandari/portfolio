# Narek Shabandari — Portfolio

Personal portfolio website built with Next.js, showcasing my experience, skills, and contact information.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Theming:** next-themes (dark/light mode)
- **Contact:** EmailJS + mailto fallback

## Features

- Animated hero section with a marquee skills ticker
- About, Experience, and Contact sections with scroll-triggered animations
- Dark/light theme toggle
- Contact form (desktop) with copy-to-clipboard email and Telegram link
- Fully responsive layout

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Docker

Run the app in a container:

```bash
docker compose up -d --build
```

The app will be available at [http://localhost:3000](http://localhost:3000).

To stop it:

```bash
docker compose down
```

## Deployment

The project uses a GitHub Actions workflow (`.github/workflows/deploy.yml`) that triggers on every push to `main`. It SSHs into a VPS and runs:

```bash
git pull origin main
docker compose up -d --build
```

### Required GitHub Secrets

| Secret | Description |
|---|---|
| `SSH_HOST` | VPS IP address or hostname |
| `SSH_USER` | SSH username |
| `SSH_PRIVATE_KEY` | Private key for SSH authentication |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with theme provider
│   ├── page.tsx          # Main page, assembles all sections
│   └── globals.css
└── components/
    ├── Header.tsx
    ├── HeroSection.tsx
    ├── SkillsSection.tsx
    ├── AboutSection.tsx
    ├── ExperienceSection.tsx
    ├── ContactSection.tsx
    ├── CustomButton.tsx
    ├── CustomInput.tsx
    └── CustomTextArea.tsx
```

## Contact

- **Email:** narekshabandari01@gmail.com
- **Telegram:** [@narek_shabandari](https://t.me/narek_shabandari)
