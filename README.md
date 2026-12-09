# Yograj Yangali — Personal Portfolio

A modern, responsive, dark-themed personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Motion**, and **Lucide Icons** for **Yograj Yangali**, a BSc Data Science student, aspiring software developer, and entrepreneur from Mumbai, India.

---

## Features

- **Dark Obsidian Visual Identity**: Black and charcoal surfaces with electric purple and cobalt blue accents, clean typography (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`), subtle glassmorphism, and reduced-motion support.
- **Dynamic Project Management**: Every project card, category filter, and detail modal is generated directly from a single centralized file (`src/data/projects.js`).
- **Clear Skill Transparency**: Separates proficient skills from currently learning skills across Programming, Data Science, Web Development, Tools, and Product & Mindset.
- **Resume Preview & Export**: Built-in resume overview modal with one-click text download, print-to-PDF support, and easy drop-in support for a custom `public/resume.pdf`.
- **Functional Contact Form**: Strict client-side validation with support for Formspree / custom form endpoints (`VITE_CONTACT_FORM_ENDPOINT`) and a built-in `mailto:` email handoff when no endpoint is configured.
- **SEO & Accessibility**: OpenGraph tags, Twitter cards, Schema.org `Person` JSON-LD structured data, semantic landmarks, keyboard navigation, and mobile-first responsive design.

---

## Running Locally

### Prerequisites
- Node.js 18+ and npm

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Managing Projects (`src/data/projects.js`)

You never need to edit React components to manage your portfolio projects. Open `src/data/projects.js` and edit the `projects` array directly.

### Add a New Project
Add a new object to the `projects` array:

```js
{
  id: 'my-new-project',
  title: 'My New Project',
  description: 'A short summary displayed on the project card.',
  overview: 'Optional longer breakdown displayed in the View Details modal.',
  focusAreas: [
    'Optional bullet point 1',
    'Optional bullet point 2',
  ],
  image: '/src/assets/images/your-image.jpg', // or "" to use the built-in fallback
  category: 'AI & Data',                      // automatically appears in filter tabs
  technologies: ['Python', 'SQL'],
  status: 'In Progress',                      // 'Completed' | 'In Progress' | 'Concept'
  liveUrl: 'https://your-demo-link.com',      // or "" if not deployed yet
  githubUrl: 'https://github.com/you/repo',   // or "" if not public yet
  featured: true,                             // featured projects appear first
}
```

### Edit a Project
Update any field (such as `status`, `liveUrl`, `githubUrl`, `description`, or `technologies`) in `src/data/projects.js` and save.

### Delete a Project
Remove the project's object from the `projects` array in `src/data/projects.js`. The gallery, counts, and category filters update automatically.

---

## Customizing Profile, Skills, Certifications & Social Links

Open `src/data/portfolio.ts` to customize:
- **Profile & Bio**: Name, headline, description, rotating interests, and About Me copy.
- **Social Links**: Add your real GitHub, LinkedIn, and Instagram URLs in `socialLinks`. Once a valid `https://` URL is entered, the corresponding button automatically becomes a live external link.
- **Resume PDF**: Place your PDF at `public/resume.pdf` and set `resumePdfUrl: '/resume.pdf'` in `src/data/portfolio.ts`.
- **Skills**: Move skills from `'learning'` to `'proficient'` or add new ones in `skillCategories`.
- **Education, Certifications & Activities**: Replace placeholder certificates with completed credentials and dates in `certifications`, and update `educationList` or `activities` anytime.

---

## Configuring the Contact Form

By default, submitting the contact form validates all fields and prepares a direct `mailto:` handoff to `yangali0007@gmail.com`.

To enable automated background form submission (e.g., via [Formspree](https://formspree.io)):
1. Create a free form endpoint (e.g., `https://formspree.io/f/your-id`).
2. Create a `.env` file in the project root (or configure environment variables in your hosting dashboard):
   ```env
   VITE_CONTACT_FORM_ENDPOINT="https://formspree.io/f/your-id"
   ```
3. Rebuild or restart the app. Submissions will automatically `POST` JSON to your endpoint.

---

## Deployment

This project compiles to a static bundle in `dist/` and deploys cleanly to any static host:

- **Vercel**: Import the GitHub repository → Framework Preset: **Vite** → Build Command: `npm run build` → Output Directory: `dist`.
- **Netlify**: Connect repository → Build command: `npm run build` → Publish directory: `dist`.
- **Cloudflare Pages / GitHub Pages**: Run `npm run build` and publish the `dist/` directory.

---

## Project Structure

```text
├── index.html                  # SEO metadata, OpenGraph, JSON-LD, fonts
├── src/
│   ├── data/
│   │   ├── projects.js         # Centralized project list (add/edit/delete here)
│   │   ├── projects.d.ts       # TypeScript definitions for projects.js
│   │   └── portfolio.ts        # Profile, skills, education, certifications, links
│   ├── utils/
│   │   ├── projects.ts         # Category extraction, filtering, URL helpers
│   │   └── contactValidation.ts# Contact form validation & mailto builder
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ProjectDetailModal.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── CredentialsSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── README.md
```
