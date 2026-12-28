# Sajid Ali — Full Stack Developer Portfolio

A responsive frontend portfolio built with HTML5, custom CSS, Bootstrap 5.3.8, JavaScript, GSAP 3.13, ScrollTrigger, Lucide, and local Devicon technology logos.

## Open your portfolio

- **Quick preview:** double-click `index.html`.
- **Recommended for editing JSON:** open a terminal in this folder and run `python -m http.server 8000` (or `py -m http.server 8000` on Windows), then visit `http://localhost:8000`.
- **Deploy:** upload the entire folder to any static web host. No Node.js, npm install, framework build step, or backend is required.

When served over HTTP/HTTPS, the website reads the three files in `data/` directly. Local file previews use a generated fallback because browsers restrict file:// fetch. After changing JSON, run `python scripts/sync-data.py` to refresh the offline fallback if you normally double-click index.html. Reload the browser.

## Update project details in JSON

Open **`data/projects.json`**. All 20 projects are already included, each in an editable JSON object. The following example is a template for adding a project; replace example values with verified information and use a unique id when adding another project:

```json
{
  "id": "your-project",
  "name": "Project name",
  "url": "https://your-project.example/",
  "category": "Business Applications",
  "description": "Short description",
  "purpose": "Business purpose",
  "features": ["Feature one", "Feature two"],
  "role": "My actual responsibility",
  "stack": ["Laravel", "PHP", "HTML5", "CSS3", "Vue 3"],
  "stackNotes": "Technology evidence or clarification.",
  "challenges": "Implementation considerations",
  "screenshots": ["assets/images/your-project.jpg"]
}
```

- Add skills in the `stack` array. The filters, counts, clickable skill badges, project cards, modals, and search update automatically.
- Add screenshot files to `assets/images/` and their relative paths to the `screenshots` array. Multiple images show in the detail modal.
- Fill the description, purpose, features, role and challenges with your own verified project information. Empty fields display a clear placeholder, rather than fabricated project details.
- Change categories freely; the filters discover additional categories automatically.
- Use standard technology names, e.g. `Laravel`, `PHP`, `HTML5`, `CSS3`, `Vue 3`, `JavaScript`, `Bootstrap`, `Docker`, `Python`.

Project technology tags are based on publicly visible front-end resources where detectable. For SAQR, the Vue 3 runtime and Laravel session indicator were visible, but you should confirm the complete stack and your actual contributions. Backend details for the other projects remain editable; no blanket Laravel/Vue technology claim was made. Python and ML tools are included in a learning/exploration group.

## Other editable JSON files

- **`data/skills.json`:** skill categories, technology names, local logo paths, generic icon names, and preferred project technology filters. Add a technology in `technologies` and reference its name in any group or project stack.
- **`data/config.json`:** WhatsApp number (`923339174310`), CV path and the number of projects initially loaded per page. The number is in international format, without a plus sign.
- **`index.html`:** personal information, verified experience timeline, metadata and layout.
- **`assets/css/style.css`:** colors, typography, spacing, layouts.
- **`assets/js/animations.js`:** GSAP and reduced-motion behavior.

## Features

- Responsive hero and animated technical illustration, dark/light theme, sticky navigation.
- Skill tiles with local brand logos, including PHP, Laravel, Vue 3, Docker, Python, NumPy, Pandas, Scikit-learn, TensorFlow, PyTorch and Jupyter.
- Technology and category filtering and keyword search work together; click a skill tile or project technology badge to apply that skill filter.
- Load more (6 at a time) or view all 20 projects; displayed count updates to 20 of 20.
- Real screenshots for 11 project entries (12 images total, including an extra GICCI dashboard image).
- WhatsApp-only contact form: full name, email and message. The send button opens WhatsApp with the formatted message; it does not send it automatically. No email-send button, backend, or storage of visitor information.
- JSON-powered detail modals, accessible controls, reduced motion, social links, and SEO metadata.

## Verification and publishing

The browser smoke test checks JSON loading, filter/search combinations, skill logos, 20-project pagination, detail modals, theme switching, WhatsApp form validation and exact URL encoding, 8 screen sizes, mobile navigation, local offline preview and GSAP. The test intercepts the WhatsApp link, so no message is actually sent.

To run tests, install Python Playwright and Chromium, then execute `python tests/smoke_test.py`. Set `CHROMIUM_PATH` if using a custom Chromium executable.

The earlier `project-link-check.json` records capture outcomes. The `technology-source-check.json` records visible technical indicators. Some project sites were blocked, returned errors, or lacked a usable screenshot. Keep the remaining placeholder images until genuine screenshots are supplied. Confirm your complete project technology stacks and add the actual CV before publishing.

Third-party libraries and Devicon retain their original notices. Confirm you have permission to display the public project screenshots in your portfolio.
