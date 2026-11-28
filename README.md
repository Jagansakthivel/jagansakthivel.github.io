# Jagan Sakthivel — Portfolio V4

Standalone React/Vite source adapted from your Figma Make project. Signal Sculpture artwork, screenshots, motion, Workbench, Kernel Diaries, Lab and personal editorial sections are retained.

## Run locally
Use a Node.js version supported by Vite 8 (22.12+ or 20.19+). From this folder:

```sh
npm install
npm run typecheck
npm run dev
npm run build
```

Deploy the Vite project to Vercel (build: `npm run build`, output: `dist`). `vercel.json` handles the Kernel Diaries route.

## Before publishing
- Verify the LocalDrop live URL, GitHub repositories, LinkedIn and public email. The supplied LocalDrop URL was taken from your latest resume details; reachability was not checked.
- Replace `public/resume.html` with your final PDF or update its contents and links. This package includes a printable résumé summary, not the original final PDF.
- Add certificate verification URLs only after obtaining the actual credential links.
- Test mobile, keyboard, reduced motion, screenshot dialogs and every external link.

## Apply to your existing Make file
The original Figma Make file was not modified. Use the accompanying Make prompt, or manually transfer the modified App.tsx, index.css and public/resume.html. Keep Make's own Vite configuration and document shell if staying inside Make; set title and description through its site settings. The standalone configuration here is intended for external deployment only.

## V4 responsive fix
Mobile and tablet layout use natural image dimensions, normal-flow screenshots and compact spacing; desktop remains unchanged. No Figma AI credits required for local deployment. The original Make file cannot be overwritten using the available connector. If manually editing Make, use `src/App.tsx`, `src/index.css`, and `src/SignalSculpture.tsx` together, plus `public/resume.html`; preserve Make's site configuration. 

### Verification
A Chromium layout fixture generated from the TSX markup (not a running React build) was checked at 320, 360, 390, 430, 768, 1024 and 1440px using the real screenshot assets and CSS, with fallback fonts. At 320–430px, inter-project spacing is 60px, collapsed notes have zero height, screenshots load, and the hero title/art container fit. No document-level horizontal overflow was measured at any tested width. React interactions, animation rendering and a full Vite build still require testing with installed dependencies.

## V5 theme and typography
The header sun/moon control toggles the theme; the system preference is used until a selection is stored in localStorage. Kernel Diaries has its own visible control using the same preference. The hero canvas adapts its copper colors in both modes, including reduced-motion mode. System Helvetica/Arial replaces external font imports; decorative micro-labels and repeated footer tags are removed.

## V6 project showcase

All five screenshots now use macOS-inspired window frames with decorative traffic lights, window titles, and a click-to-enlarge action. Desktop layouts show the windows side by side; phones stack them in reading order. Both themes have their own window chrome. Extract the ZIP into a folder and run `npm install` then `npm run dev` from that folder (package.json is at the ZIP root).

## V7 layout changes
Unified project alignment, tighter responsive spacing, single project action row and zero-height collapsed notes. Validated static Chromium layout in both themes at 320, 390, 768, 950, 1024 and 1440 pixels. Full React runtime not tested here.

### Email contact
Email me opens Gmail compose in a new tab with the recipient prefilled. The visible email address and Mail app links retain standard mailto support. Gmail may require sign-in.
