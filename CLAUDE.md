# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development
- To run the application, open `spiritual-compass.html` in a web browser. For local development, serve the directory using a simple HTTP server (e.g., `python3 -m http.server 8000`).
- The application uses `localStorage` to track user preferences (last quote, image, visit time).

## Architecture
- Single-page static application with embedded CSS/JS.
- Data sources:
  - Quotes: `quotes.json` (contains English text + Hindi translations)
  - Images: `images.json` (contains titles/messages in English + Hindi)
- Frontend loads random data from JSON files on startup, with UI controls for refreshing content.
- Key flow:
  1. Initialize greeting based on time of day
  2. Load random quote from `quotes.json` (prioritizing Bhagavad Gita/Ramayana)
  3. Display corresponding image from `images.json`
- All UI interactions (New Quote, New Image) update `localStorage` and refresh content.

## Important Notes
- The JSON data structure includes `hindi` fields for bilingual support (English + Hindi).
- Images are stored as base64-encoded SVGs in `images.json` (optimized for performance).
- No external APIs used - all content is self-contained in repository files.
- For content updates, modify `quotes.json` or `images.json` directly (add new entries with `hindi` translations).