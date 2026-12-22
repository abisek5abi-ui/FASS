# Surprise Birthday website
Pages: photos are gallery.html, videos are videos.html.
1. Edit `js/config.js` (name, birthday as MM-DD, letter, secret, captions, wishes, final message, music).
2. Add your media with these exact names: `assets/images/photo1.jpg`…`photo8.jpg`, `assets/videos/video1.mp4`…`video4.mp4`, `assets/music/birthday.mp3`. Video 4 plays when “Open me” is clicked on the letter page.
3. Run: `python -m http.server 8000` in this folder, then open http://localhost:8000.

Notes
- Microphone blowing needs localhost or HTTPS. Tap to blow always works.
- Browsers may block autoplay; tap anywhere or press play. Music resumes on each page, with a short gap.
- Wishes edited on the page are saved in that browser only; change config.js for everyone.
- Fonts load from Google Fonts; offline, fallback fonts are used.
