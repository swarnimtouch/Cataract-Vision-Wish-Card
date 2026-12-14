# My Vision Wish Card

A React web app for cataract patients. Two steps build the card:

1. **Wishes & photo** (`/`): switch on the activities to enjoy after surgery, take a selfie
   or upload a photo, and enter a name (required)
2. **Your card** (`/card`): a personalised poster is generated; download or share it

## Run

```bash
npm install
npm run dev        # http://localhost:5173 (also exposed on your LAN)
npm run build      # production build in dist/
```

## Notes

- The live camera needs HTTPS (or localhost). Over plain HTTP on a phone, "Click a selfie"
  falls back to the phone's native camera picker.
- Everything stays in memory in the browser. No photo is uploaded anywhere, and refreshing
  the page starts a fresh card from the first page.
- The poster is drawn on a canvas at 1080×1350 (`src/poster.js`), so the download is a crisp PNG.
