# TechBridge Website

A responsive website for TechBridge by Baselink Services Limited. It introduces the organization, its Data Analytics and Web Development learning pathways, its practical internship, and the internship's eight-task learning journey.

## Built with

- HTML5 for page structure and content
- CSS3 for responsive layouts, visual styling, hover feedback, and hero animations
- Vanilla JavaScript for accessible mobile navigation, interactive challenge search and filters, accessible challenge details, and roadmap interactions
- Sora typography, loaded from Google Fonts

No framework, animation library, build step, or package installation is required.

## Features

- Responsive homepage, dedicated Programs page, and interactive Challenge Hub
- Challenge Hub with eight practical briefs, track-specific styling, combined track/difficulty/category/search filters, difficulty sorting, and an accessible challenge details modal
- Challenge Hub enhancements: browser-saved completion progress, a live result count, an empty state, and resettable filters
- Shared dark/light theme control across all pages, with its selection retained while navigating the site
- Internship Tasks experience with an eight-step, 30-day learning roadmap and detailed expandable assignment briefs
- Intern Dashboard with dynamically rendered task tracking, filters and search, completion progress, browser-saved status, task details, and a reset action
- Dashboard activity heatmap with genuine task, Challenge Hub, task-detail, and technology interactions saved locally; activity intensity, active-day totals, and current streak are calculated from the event log
- Dashboard statistics separate completed, in-progress, and not-started tasks, while the current-task card supports an explicit primary task and a suggested next task
- Optional 30-day internship countdown configured with the intern's actual start date and saved locally
- Dashboard Technology Explorer for Next.js, Vue.js, Angular, and backend development, plus a direct link to the existing Challenge Hub
- Dashboard sidebar navigation, responsive layouts, accessible task dialog, toast feedback, staggered sidebar/task reveals, animated progress and ambient hero motion with reduced-motion support
- Interactive Internship Roadmap with Data Analytics and Web Development tracks, each containing eight official assignments
- Vanilla JavaScript track switching that updates selected states, milestone labels, introduction days, previews, and task details without reloading
- Cinematic navy roadmap styling with a responsive curved SVG path, glowing milestone buttons, hover previews, responsive task-detail panels, and reduced-motion support
- Mobile navigation across all pages, with list and close icons, Escape-key support on the existing pages, and native disclosure controls on the Internship Tasks page
- Responsive, JavaScript-free mobile navigation on the Internship Tasks page
- TechBridge logo in the header and footer, plus a branded favicon
- Homepage hero illustration with stationary elliptical tracks and glowing particles that travel along them
- Layered orbit sections that let the particles move behind and in front of the central T logo
- Subtle particle twinkle and reduced-motion support
- Homepage pathway cards for Data Analytics and Web Development, with hover feedback and expandable details
- Task cards that show the official introduction day, description, difficulty, and technologies for each project, with expandable requirements, skills, implementation guidance, scope, deliverables, and completion checklists
- Native task disclosures work without JavaScript; an optional script keeps only one assignment brief open at a time in older browsers
- Clear progression from beginner web foundations to advanced platform integration
- Internship information and application calls to action
- Smooth in-page navigation and visible keyboard focus indicators

## Project structure

```text
Tech-Bridge/
|-- assets/
|   |-- css/
|   |   |-- style.css
|   |   |-- theme.css
|   |   |-- tasks.css
|   |   |-- roadmap.css
|   |   |-- challenges.css
|   |   `-- dashboard.css
|   |-- js/
|   |   |-- navigation.js
|   |   |-- theme.js
|   |   |-- tasks.js
|   |   |-- roadmap.js
|   |   |-- challenges.js
|   |   `-- dashboard.js
|   `-- images/
|       |-- brand/
|       |   |-- techbridge-logo.png
|       |   `-- favicon.png
|       |-- ui/
|       |   |-- list.png
|       |   `-- close.png
|       `-- source/
|           |-- Logo.jpeg
|           `-- techbridge-logo-source.jpeg
|-- index.html
|-- programs.html
|-- tasks.html
|-- roadmap.html
|-- challenges.html
|-- dashboard.html
|-- README.md
`-- .gitignore
```

All HTML pages stay together in the project root for simple static hosting and GitHub Pages compatibility. Shared and page-specific styles are grouped in `assets/css`, page scripts in `assets/js`, brand graphics in `assets/images/brand`, interface icons in `assets/images/ui`, and original image sources in `assets/images/source`.

## Run locally

Open `index.html` in a browser to view the homepage, `programs.html` to view the Programs page, `challenges.html` to explore and filter the challenge library, `tasks.html` to view the Internship Tasks experience, `roadmap.html` to explore both interactive internship tracks, and `dashboard.html` to open the Intern Dashboard. You can also serve the folder with any basic static file server.

## Official links

- Internship application: https://forms.gle/8EbdSy5ttGfLZfjv5
- WhatsApp community: https://chat.whatsapp.com/FqpBvYS4oaK32cXDxc8JIS
- LinkedIn: https://www.linkedin.com/company/techbridge-services/
- Facebook: https://www.facebook.com/p/Baselink-Services-100066771475783/

The internship submission form is intentionally not linked from the public website; interns use it for their final project submission.
