Fairswing: self-hosting

Real courses and phone swing need the page served over HTTPS.

Easiest way (no server):
 1. Put index.html in a folder on a computer.
 2. Open https://app.netlify.com/drop and drag the folder onto the page.
 3. Open the https address it gives you in Safari on the iPhone.
    Share > Add to Home Screen makes it open full screen.
GitHub Pages or any web server with HTTPS also works. Opening the file
directly, or a plain http:// address, will not give motion access.

On the phone: turn on Portrait Orientation Lock in Control Center, turn the ringer on, tap Set up swing,
allow Motion & Orientation access.

Data: course layouts (c) OpenStreetMap contributors. Search: Nominatim, then
Photon. Downloads: overpass.private.coffee, overpass-api.de, then a spare run
by VK in Russia (maps.mail.ru), which gets the course's map area only.
aerial imagery (c) Esri, Maxar, Earthstar Geographics. These are free shared
services for light personal use; check their terms before sharing widely.
3D drawing uses three.js r128 from cdnjs.


MODES
Casual: phone swing, swipe (golf cap button) or power slider, any hole.
Pro Mode: phone swing only, all holes in one go, same swing settings for everyone. Pro Mode rounds count on the course leaderboard.
Practice modes have their own boards, split into motion swings and swipe/slider shots, with a choice of theme.

SHARED LEADERBOARD (Google Sheet)
1. Make a blank Google Sheet, open Extensions > Apps Script.
2. Replace the code there with leaderboard-script.gs and save.
3. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Approve the permission prompt.
4. Copy the web app address (ends in /exec) into BOARD_URL near the top of the leaderboard section in index.html.
Delete a row in the Scores tab to remove an entry. Until BOARD_URL is set, scores stay on each phone.
It does not work in the Claude artifact copy, only the self-hosted one.
Beating a course's longest Pro Mode drive or lowest stroke total shows a record pop-up.
Putt Putt Courses: seven 3-hole mini golf courses, one per look, with Casual and Pro Mode and their own leaderboard.

The home screen has five tabs: Golf, Putt Putt, Real Courses, Practice and Settings.
Playing screen: Standard (controls in a bottom panel) or Simplified (large round swing button). Change it in the Settings tab or from the in-game Menu.
Updates: back on the home screen, the self-hosted game reloads itself if a newer version has been uploaded.
