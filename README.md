# Vineet Singh Butola — Portfolio Website

A responsive, single-page developer portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. Designed to present verified academic details, technical skills, and software development projects for internship and entry-level roles. Hosted on GitHub Pages with zero build step and zero external runtime dependencies.

**Live website:** https://vineetsinghbutola.github.io/portfolio/  
**Repository:** https://github.com/vineetsinghbutola/portfolio

## Highlights & Features

- **Dehradun Topographic Hero:** Doon Valley contour-line artwork with Dehradun marked as a survey spot height, paired with a crisp introduction, role focus, quick profile strip, and smooth load animation.
- **Resume-Aligned Sections:**
  - **About:** MCA student introduction (2025–2027), quick facts, and verified soft skills.
  - **Technical Skills:** Organized categories matching the resume (`Java`, `C`, `HTML5`, `CSS3`, `JavaScript`, `REST APIs`, `MySQL`, `SQLite`, `JDBC`, `OOP`, `DSA`, `VS Code`, `IntelliJ IDEA`), plus a clearly labeled section for project-exposed technologies (`Python`, `Flask`, `SVM`, `Google Maps API`, `Weather API`).
  - **Featured Projects:** Filterable showcase for *EcoRoute*, *Smart Travel Planner*, and *Voice Stress Detection System*, with custom preview illustrations and accessible `<dialog>` case-study modals detailing problem scope, features, tech stack, and individual contributions.
  - **Education Timeline:** Complete verified academic history (MCA, BCA with CGPA 7.63, Class XII, Class X).
  - **Contact:** Clickable and copyable email/phone details, GitHub and LinkedIn links, and a client-side contact form that prepares a pre-filled `mailto:` draft.
- **Working Resume Download:** Direct PDF download (`assets/Vineet_Singh_Butola_Resume.pdf`) from the header, hero, mobile menu, contact section, and footer.
- **Accessibility & UX:** Light and dark theme switcher (persisted in `localStorage`), scroll-spy navigation, keyboard focus styles, skip link, mobile navigation drawer, and `prefers-reduced-motion` support.
- **Self-Hosted Fonts:** Bundled `Bricolage Grotesque` and `Source Serif 4` variable fonts (`woff2`) licensed under the SIL Open Font License.

## Project Structure

```text
portfolio/
├── index.html                           # Semantic single-page structure & inline contour SVG
├── css/
│   └── style.css                        # Design tokens, responsive layout, light/dark themes
├── js/
│   ├── projects.js                      # Verified project case-study data
│   └── main.js                          # Theme toggle, nav spy, filters, modal, copy & form logic
├── assets/
│   ├── favicon.svg
│   ├── Vineet_Singh_Butola_Resume.pdf   # Downloadable resume PDF
│   ├── fonts/                           # Self-hosted woff2 fonts
│   └── projects/                        # Optimized project preview illustrations
├── README.md
└── .gitignore
```

## Run Locally

Start a lightweight local HTTP server from the repository root:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

*(Note: Running via a local server ensures proper font loading and PDF download behavior compared to opening `index.html` over `file://`.)*

## Deploy to GitHub Pages

1. Commit and push changes to the `main` branch of your GitHub repository.
2. Open **Settings → Pages** in the repository on GitHub.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait a minute or two for GitHub Pages to publish. The live site will update at `https://vineetsinghbutola.github.io/portfolio/`.

## Updating Content

- **Projects & Case Studies:** Update card markup in `index.html` and corresponding modal entries in `js/projects.js`.
- **Resume PDF:** Replace `assets/Vineet_Singh_Butola_Resume.pdf` (keep the same filename, or update the `href`/`download` attributes in `index.html`).
- **Fonts:** SIL Open Font License (Bricolage Grotesque and Source Serif 4).
