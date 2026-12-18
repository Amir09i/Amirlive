# AMIR GAMING — Road to 1K

Static GitHub Pages counter for `@amir09i`.

## Setup
1. Create a Google Cloud project and enable **YouTube Data API v3**.
2. Create an API key. Restrict it to YouTube Data API v3 and, after publishing, to your GitHub Pages website referrer.
3. Upload `index.html`, `style.css`, and `app.js` to your GitHub repository.
4. Open the site and tap the gear icon. Paste the API key and save.

The page refreshes every 60 seconds. It uses YouTube Data API `channels.list` with `forHandle=@amir09i`.
**Important:** YouTube rounds `subscriberCount` to three significant figures. This is not the exact Studio live count. The API key is stored in this browser's local storage; do not share it. Restrict it in Google Cloud.
