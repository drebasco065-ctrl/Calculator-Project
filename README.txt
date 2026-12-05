LIFETIME CALCULATOR PRANK
=========================

FILES
-----
index.html  - website structure
style.css   - calculator and cinematic reveal styling
script.js   - calculator logic, lyric sequence, and YouTube player

HOW TO OPEN
-----------
1. Extract the ZIP folder.
2. Open index.html in your browser.
3. Type a calculation (example: 2 + 2).
4. Press "=" to trigger the prank.

EDIT IN NOTEPAD++
---------------
Right-click index.html, style.css, or script.js and choose Edit with Notepad++.
Keep all three files in the same folder.

MUSIC / START POINT
-------------------
The project embeds the official Ben&Ben "Lifetime (Reimagined)" YouTube video
(ID: Vd4E1wBRhdA). It does not include an MP3 download.

In script.js, find:
const START_AT_SECONDS = 0;

Change 0 to the number of seconds where the Pre-Chorus line
"Smoke and ashes..." begins. For example, 142 means 2:22.

Autoplay can be blocked by some browser/device settings. If that happens,
press Play in the embedded YouTube player.

GITHUB PAGES
------------
Upload index.html, style.css, and script.js to the root of your GitHub
repository. Then go to Settings > Pages and publish from the main branch
(root folder). Your website link will be shown in the Pages section.
