# Jagan Sakthivel — Portfolio

[Visit the portfolio](https://jagansakthivel.github.io/) · [GitHub profile](https://github.com/Jagansakthivel)

A personal developer portfolio built with React, TypeScript and Vite. I wanted a place to explain the engineering behind my projects rather than simply list technologies.

## Inside the site

- **Signal Sculpture:** a procedural Canvas animation with cursor response and theme-aware copper filaments.
- **Selected work:** SwiftDocs, FileStream, LocalDrop and Capacity Connect, with real screenshots, macOS-inspired previews and engineering notes.
- **Digital Workbench:** an interactive map of my development workflow.
- **Kernel Diaries:** an animated map of my Linux explorations.
- **Accessibility:** keyboard controls, reduced-motion support, responsive layouts and a persistent light/dark theme.

### Project previews

| SwiftDocs | LocalDrop |
| --- | --- |
| <img src="public/projects/swiftdocs-tools.png" alt="SwiftDocs interface" width="360"> | <img src="public/projects/localdrop-pairing-demo.png" alt="LocalDrop pairing demo" width="360"> |

## Run locally

Use Node.js 24 (the deployment workflow uses this version).

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run build
npm run preview
```

## Deployment

GitHub Actions builds the Vite application and publishes the `dist/` directory to GitHub Pages. The deployment workflow also copies the HTML shell for the Kernel Diaries route and the static fallback page.

## Structure

```text
src/                 React components, artwork and styles
public/              Project screenshots, SVG icons and résumé
.github/workflows/   Build and deployment workflow
```

The project previews are real interface captures; the LocalDrop screenshot contains an inert demonstration session and the FileStream pairing credentials are masked.

| FileStream pairing | FileStream library |
| --- | --- |
| <img src="public/projects/filestream-pairing-demo.webp" alt="FileStream pairing" width="360"> | <img src="public/projects/filestream-library.webp" alt="FileStream media library" width="360"> |

## Contact

[Portfolio](https://jagansakthivel.github.io/) · [LinkedIn](https://www.linkedin.com/in/jagan-sakthivel-dev/) · [Email](mailto:jagansakthi36@gmail.com)

## Live projects

- [SwiftDocs](https://swiftdocs-app.vercel.app/)
- [FileStream](https://filestream-app.vercel.app/)
- [LocalDrop](https://localdrop-app.vercel.app/)
