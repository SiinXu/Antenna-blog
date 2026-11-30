# Antenna

<p align="center">
  <img src=".github/readme/banner.webp" alt="Antenna homepage hero" width="100%">
</p>

<p align="center">
  [![Live](https://img.shields.io/badge/live-antenna.incidental.site-2f4f3e?style=flat-square)](https://antenna.incidental.site/)
  ![Updates](https://img.shields.io/badge/updates-from_Notion-5a4a32?style=flat-square)
  [![License](https://img.shields.io/badge/license-MIT-555555?style=flat-square)](LICENSE)
</p>

The Antenna publication: a Notion-backed site for Antenna stories and updates, built on the open-source NotionNext project.

**Live site:** [https://antenna.incidental.site/](https://antenna.incidental.site/)


## Screenshots

<p align="center">
  <img src=".github/readme/desktop-light.webp" alt="Antenna on a desktop, light theme" width="78%">
  &nbsp;
  <img src=".github/readme/mobile-light.webp" alt="Antenna on a phone, light theme" width="20%">
</p>

<p align="center">
  <img src=".github/readme/desktop-dark.webp" alt="Antenna on a desktop, dark theme" width="78%">
</p>


## Highlights

- Pages and posts are read from a Notion database, so editors can write in Notion
- The heo theme (and other NotionNext themes in `themes/`) for layout
- Light and dark styles as provided by the theme
- Deployed on Vercel

## Data sources and licences

This repository is a fork of **[NotionNext](https://github.com/tangly1024/NotionNext)** by **tangly1024**, used under the **MIT Licence**. Please keep that attribution. The `LICENSE` file in this repository is the upstream MIT licence. Article content comes from the project’s Notion workspace and remains the copyright of its authors.

## Tech stack

- Next.js
- Notion API (via NotionNext)
- Tailwind CSS
- Vercel hosting (`blog.config.js` sets the public link to `https://antenna.incidental.site/`)

## Auto-update

There is no GitHub Actions crawl. New posts appear when Notion content changes and the Next.js app renders them (Vercel serves the live deployment). A push to `main` triggers a Vercel production deploy, so documentation-only changes are proposed on a branch.

## Languages

The default UI language in `blog.config.js` is Simplified Chinese, with NotionNext’s built-in language options available where configured. This app does not use the ten-locale static dictionary used on the other Incidental AI sites.
