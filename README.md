# Engineering Dossier — React

Vite + React 18 + Tailwind CSS 3 version of the original `code.html` portfolio.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

- `src/data.js` — all content (projects, skills, experience, links). Edit here.
- `src/hooks.js` — `useTheme` (dark/light, persisted) and `useCopyEmail`.
- `src/App.jsx` — shared state: theme, nav, project category, active skill, modal.
- `src/components/` — Header, About, Projects, SkillsMatrix, Resume, Contact, Footer, ProjectModal.
- `tailwind.config.js` — the original design tokens (colors, type scale, spacing).
