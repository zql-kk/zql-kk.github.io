# Repository Guidelines

## Project Structure & Module Organization

This repository is a static personal academic homepage. The root contains all source files:

- `index.html` defines page content, semantic sections, inline SVG icon symbols, and external links.
- `styles.css` contains the full visual treatment and responsive layout.
- `README.md` gives the minimal publishing and local viewing instructions.

There is no separate assets directory yet. Images are currently loaded from remote URLs, such as the GitHub profile image in `index.html`. If local assets are added later, place them in an `assets/` directory and reference them with relative paths.

## Build, Test, and Development Commands

No package manager or build system is required.

- `open index.html` opens the page in the default macOS browser.
- `python3 -m http.server 8000` serves the folder at `http://localhost:8000` for testing relative links and browser behavior.
- `npx prettier --check index.html styles.css` may be used if Node tooling is available, but it is not currently configured as a project dependency.

## Coding Style & Naming Conventions

Use plain HTML and CSS. Keep indentation at two spaces in HTML and CSS blocks, matching the existing files. Prefer semantic HTML sections with stable `id` values for navigation targets, such as `#biography`, `#publications`, and `#awards`.

In CSS, use lowercase class names with hyphens for multiword names, for example `.topnav`, `.profile-text`, and `.paper-title`. Keep styles grouped by component or section, and place responsive overrides in the existing `@media (max-width: 640px)` block when possible.

## Testing Guidelines

There is no automated test suite. Before submitting changes, manually open `index.html` or serve the site locally and verify desktop and mobile widths. Check navigation anchors, external links, portrait loading, text wrapping, and responsive behavior under 640px.

## Commit & Pull Request Guidelines

This directory is not currently initialized as a git repository, so no local commit history conventions are available. Use short, imperative commit messages when contributing through git, for example `Update publications section` or `Refine mobile layout`.

Pull requests should include a concise description of the content or style changes, screenshots for visible layout updates, and notes about any new external links or assets.

## Security & Configuration Tips

Use `target="_blank"` links with `rel="noreferrer"` as already shown in `index.html`. Avoid committing personal secrets, analytics tokens, or generated build artifacts.
