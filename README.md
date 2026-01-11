# DevOps Hub

Static landing page with markdown-driven tabs. Terminal-inspired styling with a modern DevOps feel.

## Structure

- `public/index.html` - layout and structure
- `public/styles.css` - terminal-inspired styling
- `public/app.js` - markdown loading and tabs
- `public/content/*.md` - markdown content
- `public/content/index.json` - tabs index

## Adding new pages

1. Add a new `.md` file under `public/content/`.
2. Add an entry to `public/content/index.json`.
3. Run the build and upload `dist/` to static hosting (S3, CloudFront, etc.).

## Local start

```bash
npm run dev
```

## Build

```bash
npm run build
```
