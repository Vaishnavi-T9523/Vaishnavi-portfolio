# Vaishnavi T. — Personal Portfolio Website

A responsive, dark-themed personal portfolio built with **React**, **Vite**, **Modern CSS**, and **Lucide React**. Designed to present academic background, technical skills, software engineering & AI/ML projects, and contact channels cleanly for recruiters, internship applications, and hackathons.

---

## Project Structure

```text
vaishnavi-portfolio/
├── public/
│   └── favicon.svg                 # VT monogram favicon
├── src/
│   ├── assets/                     # Project preview SVGs (add your profile photo here)
│   ├── components/                 # Reusable UI (Navbar, ProjectCard, ProjectModal, Reveal, SectionHeader)
│   ├── data/
│   │   └── portfolioData.js        # Centralized personal info, skills, projects, education & achievements
│   ├── sections/                   # Page sections (Hero, About, Skills, Projects, Education, Achievements, Contact, Footer)
│   ├── styles/
│   │   ├── tokens.css              # Design system tokens (colors, typography, radii, transitions)
│   │   └── global.css              # Base styles, layout utilities, buttons, and reveal animations
│   ├── App.jsx
│   └── main.jsx
├── .env.example                    # Optional Formspree configuration template
├── index.html                      # SEO & Open Graph metadata
├── package.json
└── vercel.json                     # Vercel production build settings
```

---

## Local Setup

### Prerequisites
- **Node.js** (v18 or newer)
- **npm** (v9 or newer)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

---

## Production Build

Create an optimized production bundle in `dist/`:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## Personalization Guide

### Adding Your Profile Photograph
Currently, the Hero section displays a clean `VT` monogram portrait frame so no fake photograph is used. To add your own photo:
1. Save your photograph inside `src/assets/` (for example, `src/assets/profile.jpg`).
2. Open `src/data/portfolioData.js`.
3. Import your photo at the top of the file:
   ```js
   import profilePhoto from '../assets/profile.jpg';
   ```
4. Update `personalInfo.profileImage`:
   ```js
   profileImage: profilePhoto,
   ```

### Contact Form Behavior & Optional Formspree Setup
- **Default behavior**: No backend credentials or API keys are exposed. Submitting the contact form validates your visitor's input and opens their email client with a pre-filled `mailto:vaishnavitholeache@gmail.com` draft (with a direct fallback link).
- **Direct HTTPS submission (Optional)**:
  1. Create a free form endpoint at [Formspree](https://formspree.io/).
  2. Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
  3. Set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id` in `.env` (and in Vercel Project Settings -> Environment Variables for production).

---

## Deploying to GitHub & Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "feat: initial personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/Vaishnavi-T9523/vaishnavi-portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Sign in to [Vercel](https://vercel.com/) with your GitHub account.
   - Click **Add New -> Project** and import your portfolio repository.
   - Vercel automatically detects **Vite** (`npm run build`, output directory `dist`) via `vercel.json`.
   - (Optional) Add `VITE_FORMSPREE_ENDPOINT` under **Environment Variables** if you configured Formspree.
   - Click **Deploy** to publish your portfolio on an HTTPS URL.
