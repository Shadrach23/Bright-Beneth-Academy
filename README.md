# Bright Benick Academy Static Website Template

This is a static, responsive school website template built with **HTML + Tailwind CSS + minimal JavaScript**. All content is left as explicit placeholders for easy replacement with your school's actual details.

## Features
- Structure and layout cloned from [siliconvalleyintsch.edu.gh](https://siliconvalleyintsch.edu.gh) (no copyrighted content used)
- All text, images, and contact info are placeholders, clearly marked in HTML and in `content.json`
- Responsive, mobile-first design
- Accessible and SEO-friendly
- Modular components in `/components/`
- Placeholder images in `/assets/`
- Optional `replace_content.js` for automated content replacement

## Getting Started

### 1. Install dependencies
This template uses [Tailwind CSS](https://tailwindcss.com/) via CDN for simplicity. No build step required.

### 2. Run Locally
You can use any static server. For example:

#### Using [http-server](https://www.npmjs.com/package/http-server):
```bash
npx http-server
```

#### Or use VS Code Live Server extension.

### 3. Deploy
- **Netlify:** Drag and drop the folder or connect your repo.
- **GitHub Pages:** Push to a GitHub repo, then enable Pages in repo settings.

## File Structure
- `/index.html` — Homepage
- `/about.html`, `/admissions.html`, `/gallery.html`, `/contact.html` — Main pages
- `/components/` — Reusable HTML partials
- `/assets/` — Placeholder images
- `content.json` — All placeholder keys and values
- `replace_content.js` — (Optional) Script to auto-replace placeholders

## Customization
- Replace all `REPLACE_WITH_...` text and images with your school's real content.
- Use the `content.json` file to map and manage all placeholders.
- Edit or extend components in `/components/` as needed.

## Accessibility & SEO
- All images have alt text placeholders
- Semantic HTML and correct heading order
- Meta tags with placeholders for title and description

---

**Template by [GitHub Copilot]**
