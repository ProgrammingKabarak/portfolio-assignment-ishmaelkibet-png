# Ishmael Kibet — Personal Portfolio

A responsive personal portfolio website built with HTML5, CSS3, and vanilla JavaScript
for the Markup and Scripting capstone project.

## Structure
```
portfolio/
├── index.html          # All page content and sections
├── css/style.css        # Styling, theme, and responsive layout
├── js/script.js         # Typewriter effect, nav toggle, scroll reveal, form handling
├── assets/               # Put your real headshot here as profile.jpg
└── README.md
```

## Sections included
- **Home** — name, title, avatar, welcome message, navigation
- **About** — short bio
- **Skills** — technical skills with proficiency bars
- **Projects** — featured project cards
- **Achievements** — certifications/awards timeline
- **Contact** — working front-end form (needs a backend service to actually send email) + social links

## To customize
1. Replace the placeholder bio, skills, project details, and achievements in `index.html`.
2. Add a real photo to `assets/profile.jpg` and swap the `.avatar` div for an `<img>`
   tag (instructions are commented directly above the avatar in `index.html`).
3. Update the contact links (`mailto:`, GitHub, LinkedIn) with your real ones.
4. To make the contact form actually send messages, connect it to a service like
   Formspree or EmailJS, or your own backend endpoint.

## Running locally
Just open `index.html` in a browser — no build step required.

## Deploying
Easiest option: enable **GitHub Pages** on this repo (Settings → Pages → deploy from
the main branch) to get a live link to submit alongside your GitHub Classroom repo.
