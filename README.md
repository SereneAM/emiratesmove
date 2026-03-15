# Integration Guide

## File placement

Copy these files into your `emiratesmove` project:

```
emiratesmove/
├── app/
│   ├── layout.js               ← REPLACE (adds Instrument Serif + DM Sans fonts)
│   ├── page.js                 ← REPLACE (wraps Calculator in grid with sidebar)
│   ├── Calculator.jsx          ← NO CHANGES (keep your existing file)
│   ├── globals.css             ← NO CHANGES (keep your existing file)
│   └── dubai-vs-abu-dhabi/
│       ├── page.jsx            ← NEW (article page)
│       └── page.module.css     ← NEW (article styles)
├── components/
│   ├── GuideSidebar.jsx        ← NEW (sidebar component)
│   └── GuideSidebar.module.css ← NEW (sidebar styles)
```

## What changed

### page.js (updated)
- Imports `GuideSidebar` and wraps both sidebar + calculator in a CSS grid
- Left column: 280px sidebar (sticky, scrolls with content)
- Right column: your existing Calculator (unchanged)
- Mobile (<860px): single column, sidebar moves below calculator

### layout.js (updated)
- Added Google Fonts link for Instrument Serif (article headings)
- DM Sans was removed in favor of keeping Source Sans 3 consistent
- Added 'Dubai vs Abu Dhabi' related keywords to SEO metadata
- Everything else unchanged

### Calculator.jsx — NOT touched
The calculator component is completely unchanged. The sidebar sits
alongside it via the grid in page.js.

## No next.config.js changes needed
I used standard `<img>` tags instead of Next.js `<Image>` for the
Unsplash photos, so you don't need to add image domain config.

When you're ready to optimize, swap to local images in `/public/images/`
and switch to `<Image>` with proper dimensions.

## Testing locally

```bash
npm run dev
```

- Homepage: http://localhost:3000 → calculator with sidebar
- Article: http://localhost:3000/dubai-vs-abu-dhabi → full article

## Adding more articles later

1. Create `app/your-slug/page.jsx` + `page.module.css`
2. Add entry to the `guides` array in `components/GuideSidebar.jsx`
3. Deploy
