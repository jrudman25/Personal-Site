# Jordan Rudman | Personal Portfolio

### 🌐 [Live Site](https://rudman-portfolio.web.app/)

A personal portfolio site showcasing my work, skills, and background as a software engineer.

## Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | React |
| **Build Tool** | Vite |
| **Styling** | MUI (Material UI), Emotion |
| **Animation** | SVG and CSS |
| **Hosting** | Firebase Hosting |
| **Testing** | Jest, jsdom |
| **Design** | Figma, Canva |

## Features

- **Animated greeting** that cycles through multiple languages
- **Compact work-first hero** with a short headline, supporting line, Resume, GitHub, and email actions, the portrait with the animated signature, and short credentials so selected work follows immediately
- **Curated projects** with four featured cards (screenshots, evidence, access notes, live and source links, details dialogs with uncropped screenshots that open full-size) and compact expandable rows for more projects
- **"Explain it like I'm 10" switch** that swaps project copy for plain-language summaries and screenshots for animated chalk drawings
- **About and skills sections** designed for quick scanning, with skills organized into six icon-led groups
- **Shared typography** through a local-font MUI theme (Aptos with system fallbacks, no font downloads)
- **Keyboard-operable navigation** with a skip-to-main-content link, static brand name beside the logo, native section links, focus transfer to destination sections, reduced-motion-aware scrolling, and a current-section indicator on desktop and in the mobile menu
- **Responsive design** optimized desktop-first with mobile scaling
- **Contact CTA** with direct email (plus copy-to-clipboard action), LinkedIn, and resume download
- **Interactive Seattle skyline** in the footer that follows the real sunrise and sunset in Seattle, with buildings to light up, a Space Needle that launches fireworks, and a passing ferry and airplane
- **Visitor signatures** drawn in the browser, replayed beside the portrait signature, exportable as SVG, and stored locally only

## Project Structure

```
src/
├── App.jsx            # Skip link, initial hash handling, and layout
├── Home.jsx           # Single-page portfolio layout
├── theme.js           # Shared MUI typography theme
├── NavBar.jsx         # Navigation bar
├── NavBarElement.jsx  # NavBar styled component
├── Projects.jsx       # Featured project cards and compact rows
├── ProjectDoodle.jsx  # Chalk drawings for the plain-language mode
├── SimpleModeSwitch.jsx # Plain-language mode switch
├── projectData.js     # Project copy, links, and evidence
├── About.jsx          # About section
├── AIWork.jsx         # AI workflow column within About
├── Skills.jsx         # Grouped skills section
├── useActiveSection.js # Current-section tracking for the NavBar
├── Contact.jsx        # CTA section
├── EmailAction.jsx    # Segmented email + copy-to-clipboard action
├── Socials.jsx        # Social media icons
├── Footer.jsx         # Site footer
├── Skyline.jsx        # Interactive Seattle skyline illustration
├── skylineData.js     # Building outlines and window patterns
├── seattleSky.js      # Sun position and time of day in Seattle
├── Loading.jsx        # SVG/CSS signature animation
├── SignHere.jsx       # Visitor signature entry point
├── SignatureDialog.jsx # Drawing pad, result, and signature actions
├── DrawnSignature.jsx # Animated visitor signature rendering
├── signaturePath.js   # Jordan's signature path data
├── signatureStrokes.js # Signature geometry, timing, export, and storage
├── AnimatedBox.jsx    # CSS fade-in wrapper
└── img/               # Image assets and project previews
```
