# Artist Login Page - Quick Guide

## Overview
An artist login page has been added to your Cassette platform. When users click "I'm an Artist" on the landing page, they are now redirected to a login page where they must enter credentials.

## Files Created

1. **artist-login.html** - Login page with ID and password fields
2. **artist-login-styles.css** - Neon synthwave styling (pink/magenta theme)
3. **artist-login-script.js** - Authentication logic

## User Flow

```
landing.html → Click "I'm an Artist" → artist-login.html → artist.html
                                         (login required)    (dashboard)
```

## Demo Credentials

For testing, use any of these login credentials:

| Login ID | Password    |
|----------|-------------|
| artist1  | password123 |
| demo     | demo        |
| admin    | admin123    |

## Features

✅ **Login ID & Password** - Standard authentication fields
✅ **Password Toggle** - Show/hide password with eye icon
✅ **Remember Me** - Checkbox to save login ID
✅ **Form Validation** - Real-time input validation
✅ **Error Messages** - Clear feedback for invalid credentials
✅ **Neon Synthwave Theme** - Pink/magenta artist colors
✅ **Glassmorphism** - Frosted glass effects
✅ **Smooth Animations** - Professional micro-interactions
✅ **Back Button** - Return to landing page
✅ **Responsive Design** - Works on all devices

## How to Test

### Option 1: Using START_SOUNDCHAIN.bat
```bash
# Run the server
START_SOUNDCHAIN.bat

# Navigate to:
http://localhost:8000/landing.html

# Click "I'm an Artist"
# Enter credentials: artist1 / password123
```

### Option 2: Using Python
```bash
python -m http.server 8000

# Navigate to:
http://localhost:8000/landing.html
```

## Color Scheme

The artist login uses the **pink/magenta** theme:
- Primary: `#ff0080` (Hot Pink)
- Accent: `#8b00ff` (Purple)
- Gradient: Pink to Purple
- Border: Pink neon glow

This matches the artist card styling from the landing page.

## Session Management

After successful login:
- `sessionStorage.setItem('isArtistAuthenticated', 'true')`
- `sessionStorage.setItem('artistLoginId', 'loginId')`
- If "Remember Me" checked: `localStorage.setItem('artistLoginId', 'loginId')`

## Customization

### Change Demo Credentials
Edit `artist-login-script.js`:
```javascript
const DEMO_CREDENTIALS = {
    'your_id': 'your_password',
    'artist1': 'password123'
};
```

### Connect to Real Backend
Replace the setTimeout in `artist-login-script.js` with:
```javascript
const response = await fetch('/api/artist/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ loginId, password })
});
const data = await response.json();
if (data.success) {
    // Store token and redirect
}
```

### Change Colors
Edit `artist-login-styles.css`:
```css
:root {
    --secondary-color: #ff0080;  /* Change pink */
    --accent-color: #8b00ff;     /* Change purple */
}
```

## Security Notes

⚠️ **Current Implementation**:
- Demo credentials stored in JavaScript
- Client-side validation only
- No encryption
- Suitable for **prototype/demo only**

🔒 **For Production**:
- Move authentication to server-side
- Use HTTPS
- Hash passwords (bcrypt, argon2)
- Implement JWT tokens
- Add rate limiting
- Use CSRF protection
- Add 2FA (optional)

## Next Steps

1. **Add authentication check to artist.html**:
   ```javascript
   // Add to artist.html
   if (sessionStorage.getItem('isArtistAuthenticated') !== 'true') {
       window.location.href = 'artist-login.html';
   }
   ```

2. **Integrate with backend** (if available)
3. **Add password reset functionality**
4. **Add sign-up page for new artists**

## Troubleshooting

### Issue: Login not working
- Check browser console for errors
- Verify credentials match DEMO_CREDENTIALS
- Clear sessionStorage: `sessionStorage.clear()`

### Issue: Redirects back to login
- Check sessionStorage: `sessionStorage.getItem('isArtistAuthenticated')`
- Should return `'true'` after successful login

### Issue: Remember me not working
- Check localStorage: `localStorage.getItem('artistLoginId')`
- Clear if needed: `localStorage.clear()`

## File Structure

```
B3-Dead-coders-main/
├── landing.html              ← Updated (artist link changed)
├── artist-login.html         ← New login page
├── artist-login-styles.css   ← New styles
├── artist-login-script.js    ← New authentication
├── artist.html               ← Dashboard (needs auth check)
└── ... (other files)
```

## What Changed

**landing.html**:
- Line 181: Changed `href="artist.html"` to `href="artist-login.html"`

Now when users click "I'm an Artist", they go to the login page first!
