# R. Rajenderan — Portfolio

A cinematic, responsive portfolio for an aspiring Assistant Director, screenplay writer and Data Science student.

## Install and run

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the local address shown.
4. Run `npm run build` to create the production files in `dist`.
5. To preview the production build, run `npm run preview`.

## Update content

All personal details, navigation, skills, projects, education, languages and social links live in `src/data/portfolioData.js`. Edit that one file instead of changing individual components.

## Replace the portrait

Add an optimized WebP portrait at `public/images/rajenderan-portrait.webp`. In `src/App.jsx`, find the comment inside `portrait-placeholder` and replace the placeholder contents with an image using `/images/rajenderan-portrait.webp`. Use a portrait around 800 × 1000 pixels.

## Replace project images

Add optimized WebP images to `public/images/projects/`. Replace each `project-visual` placeholder in `src/App.jsx` with an image and give every image descriptive alt text. A 3:2 crop around 1200 × 800 pixels works well.

## Add links and the CV

Place the CV at `public/rajenderan-cv.pdf`. Update each project's optional link in `src/data/portfolioData.js`. Add LinkedIn, YouTube or Vimeo links in the same file. Replace the placeholder domain in `public/robots.txt` and `public/sitemap.xml` after deployment.

## Connect the contact form

The included form validates entirely in the browser and intentionally sends no data. To use Formspree, create a form, add `VITE_FORMSPREE_ENDPOINT` to a local `.env` file, and replace the demo submit handler in `src/App.jsx` with a `fetch` request to `import.meta.env.VITE_FORMSPREE_ENDPOINT`. EmailJS can be connected similarly. Never commit secrets; variables exposed by Vite are public.

## Deploy

- **Vercel:** Import the repository, keep the Vite preset, use `npm run build`, and set the output directory to `dist`.
- **Netlify:** Import the repository, use `npm run build`, and publish `dist`.
- **GitHub Pages:** Set Vite's `base` to the repository name, build the project and publish `dist` using a Pages workflow.

After deploying, update Open Graph image metadata in `index.html`, add a sitemap using the real production domain, and test the final contact form.
