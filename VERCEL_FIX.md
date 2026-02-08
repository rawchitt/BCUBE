# Vercel Deployment Fix - File Renaming

## Problem
When deploying to Vercel, the app was opening the wrong page (listener page) instead of the landing page that asks "Are you a listener or artist?"

## Solution
Renamed files so that the landing page becomes `index.html` (Vercel's default entry point).

## Changes Made

### File Renames:
1. **`landing.html`** → **`index.html`** (Now the default entry point)
2. **`index.html`** → **`listener.html`** (Listener dashboard)

### Link Updates:

#### In `index.html` (formerly landing.html):
- Line 131: Changed listener link from `index.html` to `listener.html`
- Line 181: Artist link remains `artist-login.html` ✓

#### In `artist-login.html`:
- Line 28: Changed back button from `landing.html` to `index.html`

#### In `artist.html`:
- Line 28: Changed logo click from `landing.html` to `index.html`

### New File:
- **`vercel.json`** - Vercel configuration to ensure proper routing

## New File Structure

```
Your Project/
├── index.html              ← Landing page (listener/artist choice) [DEFAULT]
├── listener.html           ← Listener dashboard (formerly index.html)
├── artist-login.html       ← Artist login page
├── artist.html             ← Artist dashboard
├── vercel.json             ← Vercel configuration
└── ... (other files)
```

## User Flow

```
index.html (Landing - Choose listener or artist)
    ↓
    ├─→ listener.html (Listener dashboard)
    │
    └─→ artist-login.html (Artist login)
            ↓
        artist.html (Artist dashboard)
```

## Vercel Deployment

When you deploy to Vercel now:
1. ✅ Opens `index.html` by default
2. ✅ Shows "I'm a Listener" and "I'm an Artist" cards
3. ✅ Clicking "Listener" → goes to `listener.html`
4. ✅ Clicking "Artist" → goes to `artist-login.html`
5. ✅ After login → goes to `artist.html`

## Testing Locally

The local server is still running. Test the changes:

```
http://localhost:8000/
```

This should now show the landing page with the two choices!

## Vercel Deployment Steps

1. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Fix: Set landing page as index.html for Vercel"
   git push
   ```

2. **Deploy to Vercel**:
   - Vercel will automatically detect the changes
   - Or manually deploy via Vercel dashboard
   - Or use: `vercel --prod`

3. **Verify**:
   - Visit your Vercel URL
   - Should see the landing page with listener/artist choice
   - ✅ Perfect!

## What Changed for Users

**Before**: Vercel opened listener dashboard directly
**After**: Vercel opens landing page → user chooses listener or artist

## No Breaking Changes

All functionality remains the same:
- ✅ Landing page works
- ✅ Listener page works
- ✅ Artist login works
- ✅ Artist dashboard works
- ✅ All links updated correctly
- ✅ Back buttons work
- ✅ Logo clicks work

## Files Modified Summary

| File | Change |
|------|--------|
| `landing.html` | Renamed to `index.html` |
| `index.html` | Renamed to `listener.html` |
| `index.html` (new) | Updated listener link |
| `artist-login.html` | Updated back button link |
| `artist.html` | Updated logo link |
| `vercel.json` | Created new config file |

## Ready for Vercel! 🚀

Your project is now configured correctly for Vercel deployment. When users visit your site, they'll see the landing page first!
