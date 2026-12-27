# Avci Studio website

This is the approved editorial Avci Studio website, split into a maintainable VS Code project. It is plain HTML, CSS and JavaScript — no framework, package installation, stock photography or build step. The original standalone HTML is separate and remains unchanged.

## 1. Open and preview the site

1. In VS Code, select **File → Open Folder** and choose this entire `Avci Studio Website` folder. Do not open just the index file or its parent business folder.
2. Open `index.html` in the Explorer to see the website's content.
3. For the simplest preview, double-click `index.html` in Finder. It opens in your browser. Save changes with **⌘S** and refresh with **⌘R**.
4. For a local development URL, open **Terminal → New Terminal** inside VS Code. If Node.js is installed, run:

   ```sh
   node preview.mjs
   ```

   Go to http://127.0.0.1:5500/ in your browser. Stop the preview with Ctrl+C in the terminal. If port 5500 is in use, run `node preview.mjs 5501` and open http://127.0.0.1:5501/ instead.

   You can also use a VS Code local-preview extension if you already have one. The site doesn't need an npm install.

## 2. What to edit

| File | What it controls |
| --- | --- |
| `index.html` | Headlines, founder bio, services, portfolio descriptions, links, enquiry fields and booking terms |
| `styles.css` | Colours, typography, layout, spacing, responsive rules and motion |
| `images.js` | Portfolio and headshot image slots (the hero is in `index.html`) |
| `script.js` | Homepage mobile menu, draft form and terms disclosure |
| `assets/reel.js` | Homepage Selected work carousel: continuous autoplay, bounded hover/manual snap, native horizontal trackpad and touch gestures, category navigation |
| `assets/navigation.js` | Shared homepage/portfolio crossfade, reduced-motion fallback and direct section-link alignment |
| `events.html`, `travel.html`, `commercial.html`, `hospitality.html` | Individual portfolio pages |
| `portfolio.js` | Extra photos for each portfolio; main/detail photos from `images.js` are included automatically |
| `assets/films.js` | YouTube video links for the homepage showreel and all four portfolio film previews |
| `assets/cursor.js` | Shared interactive cursor for the homepage and every portfolio page |
| `assets/scroll-progress.js` | Shared reading progress indicator |
| `assets/scroll-motion.js` | Optional, soft photo fades, one-time kinetic typography and gold heading-rule reveals |
| `assets/avci-logo.png` | Approved transparent, cropped logo |
| `assets/photos/` | Your own photography |
| `preview.mjs` | Optional private local preview server |

### Add photographs to the four portfolio pages

1. Put the photos into `assets/photos/`.
2. Open `portfolio.js`. Find events, travel, commercial or hospitality.
3. Add entries like `{ file: "events-03.jpg", alt: "Conference photograph" },` between that category's square brackets.
4. Save and refresh. Homepage featured photos from `images.js` already appear in the corresponding portfolio, so you don't need to add them twice.
5. The gallery automatically hides missing files; it shows a message when no photos are configured.

The individual gallery layouts use curated editorial spreads, defined in the portfolioSpreads section of portfolio.js; extra photos automatically flow into additional spreads. The homepage title and photographs open each individual portfolio. Category links on the individual pages switch between portfolios, and Get in touch returns to the existing enquiry form with the appropriate service selected. The form remains a local draft preview, not a live email sender. If adding Instagram 02–06 later, uncomment the matching photo tags in `index.html` once the files exist.

### Add the film previews

Open `assets/films.js`. Paste the individual YouTube video links between the quotation marks for the homepage showreel, events, travel, commercial and hospitality. Leave any unfinished film empty. Save and refresh the website using the local preview server.

Use your own public or unlisted videos with embedding permitted. The video player loads when it reaches the screen, starts muted (subject to browser and YouTube autoplay rules), and leaves the play/pause, sound and fullscreen controls available. Visitors with reduced-motion preferences can start the video manually. A static photo and "coming soon" message appear until you add a valid video link. Replace these previews before launch.

### Change the hero or bio

Open `index.html`, press **⌘F**, and search for `Visual storytelling.` to change the heading. Keep the HTML tags around the text.

Search for `Photography and filmmaking have been part of my life since childhood` to find your founder bio.

### Change the brand colours

Open `styles.css`. At the top, the `:root` block contains the main palette:

```css
--navy: #002147;
--ink: #171717;
--paper: #fff;
```

Save and refresh. Changing the navy variable affects most headings, buttons and the founder section.

### Change the hero photograph

1. Export the new hero as a web-sized JPG or WebP, plus a smaller mobile copy, into `assets/photos/`.
2. In `index.html`, find the `hero-photo` image. Change its `src`, `srcset` and `alt` to the new filenames, and update the matching image preload in the page head.
3. Replace `assets/photos/web-hero-preview.jpg` with a small JPEG copy of the same photo, or update its CSS background URL and preload link. The preview is shown while the full-resolution hero loads.
4. In `styles.css`, adjust `object-position` on `.hero-photo` if a different crop is needed. Save and refresh.

To add your portrait, edit the `founder-headshot` entry in `images.js`. For portfolio work, edit the pairs of `-main` and `-detail` entries. Remove a portfolio filename to restore its placeholder.

**Important:** use photos you have permission to publish. Don't put confidential client originals or private personal files in this project.

### Change Instagram, LinkedIn or terms

Search for `instagram.com/avcistudio.global/` or `linkedin.com/in/harryavci/` in index.html. Update all matching links across the homepage and the individual portfolio pages when a handle changes.

All 12 booking clauses and the agreement are in the terms section of index.html. Only change the wording intentionally; the existing text has been reproduced, not legally reviewed.

## 3. Save your project to GitHub (recommended: private repository)

Git is the version history, GitHub is the online backup, and VS Code edits the local files.

1. Open **Terminal → New Terminal** in VS Code.
2. Check `git --version`. If you see a macOS developer-tools error, install Apple's Command Line Tools on your Mac using `xcode-select --install`, follow the system prompt, then restart VS Code. If Git is already available, skip installation.
3. Open the Source Control icon (the branching icon in the sidebar), then choose **Initialize Repository** if this folder isn't already a Git repository.
4. Review the listed files. Ensure you're only including this website folder.
5. Stage the changes, write a commit message such as `Initial Avci Studio website`, and commit. If Git requests a name/email, configure your own commit identity. GitHub lets you use a no-reply email if you prefer not to expose your personal address.
6. Press **⌘⇧P** to open the Command Palette and run **Publish to GitHub**. Sign into GitHub if prompted.
7. Name the repository `avci-studio-website` (or choose a different available name) and choose **Private**. Review the file selection if prompted. This creates and connects a new remote repository.

If you already have a GitHub repository, do not create another one. Clone or connect the correct existing repository first, and keep your local copies in sync.

Official VS Code source control guide:
https://code.visualstudio.com/docs/sourcecontrol/quickstart

Official repository publishing guide:
https://code.visualstudio.com/docs/sourcecontrol/repos-remotes

## 4. Keep making changes

For every update:
1. Make the tweak, save your files and refresh the local browser.
2. Test the layout on desktop and at mobile width (browser developer tools / device toolbar).
3. In Source Control, inspect the changes, stage them, add a short commit message (e.g. `Update portfolio photos`) and commit.
4. Use Push or Sync Changes to back up the commit to GitHub.

GitHub backup is not the same as launching the website on your public domain. Keep the repository private while you are working on it.

## 5. Let ChatGPT help

Work on the same project folder. Tell ChatGPT what you want changed, for example:
- "On the website project, change the hero headline and increase the founder picture."
- "Add a portfolio category for luxury accommodation, then test on mobile."
- "Use the coastal photos in assets/photos in the travel portfolio."

When we edit in the same accessible project folder, the changes will appear in VS Code. Review the changes, preview them, and commit/push them yourself (or explicitly ask for help with those steps).

## Before launch

- Review the populated galleries and confirm permission to showcase client photos. Add hotel/interior photography as it becomes available, plus approved client testimonials, case studies and a showreel.
- Confirm social links and the final terms.
- The enquiry form is hidden and inactive for launch; visitors see a coming-soon notice and can contact Avci Studio through Instagram or LinkedIn. Once the new email is ready, connect and test a real email/form service, then replace the notice and remove the form's `hidden` and `inert` attributes. Never put API keys or passwords in frontend JavaScript or GitHub. The preserved draft form does not transmit enquiries or acceptance records until a real sending service is connected.
- Run a final browser/physical-device test after inserting real photos.
- Arrange hosting and connect the domain only when ready. Then set up the final site URL, sitemap and Google Search Console, update the Google Business Profile website link, and configure any approved privacy-conscious analytics and enquiry conversion tracking.

The displayed photos use web-optimised copies prefixed with `web-` in `assets/photos/`. The original photographs are retained unchanged; the hero automatically selects a smaller image on mobile. The logo introduction plays once per browsing session, and is skipped for direct section links or reduced-motion preferences.

The 41 unique newly supplied originals are organised by category in the sibling folder `Avci Studio Portfolio Originals` (including a camera-filename map). Their web copies are inside `assets/photos/`; every portfolio page has a static image fallback and `portfolio.js` contains the editable gallery configuration. The homepage uses main/detail selections from `images.js` (with static image fallbacks in `index.html`) and a four-image Instagram strip. Edit the short visible `caption` in `images.js` (featured photos) or `portfolio.js` (additional photos); the separate `alt` field remains descriptive for accessibility. Five exact duplicate incoming files are preserved separately under `duplicates` in the originals folder, not displayed again.
