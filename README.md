# Shravani Kadam — Portfolio

A proper multi-file React portfolio, built with esbuild.

## Project Structure

```
src/
  main.jsx              ← entry point
  App.jsx               ← root component (particles, theme)
  styles.css            ← all styles with fluid clamp() typography
  data.js               ← all portfolio content (skills, projects, certs...)
  hooks.js              ← useReveal, useCounter, useCursor hooks
  icons.js              ← all SVG icon components
  components/
    Nav.jsx             ← responsive navbar + theme toggle
    Hero.jsx            ← animated hero section
    About.jsx           ← about + animated stat counters
    Skills.jsx          ← skill cards
    Projects.jsx        ← filterable project cards
    Achievements.jsx    ← DIPEX 2025 + 2026 achievement cards
    Certifications.jsx  ← certification cards
    Contact.jsx         ← contact form + links
dist/
  index.html            ← open this in browser (no server needed)
  bundle.js             ← compiled React bundle
  bundle.css            ← compiled styles
```

## To run (open in browser)
Just open `dist/index.html` in any modern browser.

## To rebuild from source
```bash
npm install
npm run build
```

## Customise
- Edit `src/data.js` to update skills, projects, achievements, certs
- Update your email/GitHub/LinkedIn in `src/components/Hero.jsx` + `Contact.jsx`
- Replace resume PDF URL in `src/components/Hero.jsx`
