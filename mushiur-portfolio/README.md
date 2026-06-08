# Md Mushiur Rahman — Portfolio

Personal portfolio site built with React 18, TypeScript, Vite, and Tailwind CSS.

## Stack
- **Framework**: React 18 + TypeScript
- **Build tool**: Vite
- **Styling**: Tailwind CSS
- **Font**: Kanit (Google Fonts)

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Editing Content

All content lives in **`src/data/portfolio.json`** — no need to touch any components.

| Field | What to edit |
|-------|-------------|
| `profile` | Name, tagline, bio, social links |
| `experience` | Work history |
| `projects` | Projects list |
| `education` | Degrees |
| `awards` | Awards & recognition |
| `memberships` | Org memberships |

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework: **Vite** (auto-detected)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy**

## Avatar

Replace `public/avatar.png` with your photo to update the hero image.
