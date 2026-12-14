MATCHUP — Pauper sideboard guide (phone app)

Put this whole folder on a free static host, open it on your phone once with signal,
then add it to your Home Screen. After that it works offline.

Netlify: log in at netlify.com, open "Add new site" > "Deploy manually" and drag this folder in.
GitHub Pages: make a public repo, upload these files to the root, then Settings > Pages >
  "Deploy from a branch" > main / root.

iPhone: open the site in Safari > Share > Add to Home Screen.
Android: open in Chrome > menu > Add to Home screen / Install app.

Updating: replace the files on the host and change VERSION in sw.js (matchup-v1 -> matchup-v2).
The app picks up the new version the next time it is opened with signal.
