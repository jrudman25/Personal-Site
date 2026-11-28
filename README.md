# Jordan Rudman — Personal Portfolio

### 🌐 [Live Site](https://rudman-portfolio.web.app/)

A personal portfolio site showcasing my work, skills, and background as a software engineer.

## Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | React, React Router |
| **Build Tool** | Vite |
| **Styling** | MUI (Material UI), Emotion |
| **Animation** | Framer Motion |
| **Hosting** | Firebase Hosting |
| **Testing** | Jest, jsdom |
| **Design** | Figma, Canva |

## Features

- **Animated greeting** that cycles through multiple languages
- **Compact work-first hero** with a short headline, supporting line, primary actions (including direct Resume access), the portrait with the animated signature, and location, education, and technology pills so selected work follows immediately
- **Curated project grid** with real preview screenshots for featured work, expandable details, outcomes, key features, standout notes, live/repo links, and tech stack tags
- **Approach and skills sections** designed for quick scanning, with skills organized into six icon-led groups
- **Shared typography** through a local-font MUI theme (Aptos with system fallbacks, no font downloads)
- **Keyboard-operable navigation** with a skip-to-main-content link, static brand name beside the logo, native buttons, reduced-motion-aware scrolling, and a current-section indicator on desktop and in the mobile menu
- **Responsive design** optimized desktop-first with mobile scaling
- **Contact CTA** with direct email (plus copy-to-clipboard action), LinkedIn, and resume download

## Project Structure

```
src/
├── App.jsx            # Router, skip link, and layout
├── Home.jsx           # Single-page portfolio layout
├── Error.jsx          # 404 page
├── theme.js           # Shared MUI typography theme
├── NavBar.jsx         # Navigation bar
├── NavBarElement.jsx  # NavBar styled component
├── Projects.jsx       # Curated project grid and expandable rows
├── Skills.jsx         # Grouped skills section
├── useActiveSection.js # Current-section tracking for the NavBar
├── Contact.jsx        # CTA section
├── EmailAction.jsx    # Segmented email + copy-to-clipboard action
├── Socials.jsx        # Social media icons
├── Footer.jsx         # Site footer
├── Loading.jsx        # Framer Motion signature animation
├── AnimatedBox.jsx    # CSS fade-in wrapper
└── img/               # Image assets and project previews
```
