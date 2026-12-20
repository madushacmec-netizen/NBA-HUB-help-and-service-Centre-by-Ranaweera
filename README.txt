NBA-HUB website
by Ranaweera's Community Service Center

WHAT IS IN THIS FOLDER
  index.html   the whole website (open it in any browser)
  shots/       screenshots of your two websites

PUT IT ONLINE (GitHub Pages)
  1. Create a new repository on GitHub (for example nba-hub-site).
  2. Upload index.html and the shots folder to it.
  3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
  4. Your site appears at https://YOUR-NAME.github.io/nba-hub-site/

TURN ON THE SEND BUTTON
  Open index.html in a text editor, find the line
      var CONTACT_EMAIL='';
  and put your email between the quotes. Visitors who press Send will
  open their email app with the request ready to go.
  Leave it empty and the page shows only the Copy text button.

CHANGE SCORES AND STANDINGS
  Scores and standings are a snapshot from Dec 20, 2026. They are in the
  script near the top: the lists called NEXT, FINAL, W and E.

NOTE
  The Google, GitHub and NBA HUB sign-in buttons open your real sites'
  sign-in pages in a new tab. This page does not log anyone in itself.
NBA-HUB - fixed version

Files: index.html, styles.css, script.js, shots/ (two screenshots).
Keep them together in one folder.

TO RECEIVE TICKETS
Open script.js and fill in the CONFIG block at the top:
  contactEmail: 'you@example.com'   (Submit opens the visitor's email app)
  or
  formEndpoint: 'https://formspree.io/f/xxxx'   (tickets are sent to you automatically)
Until you do, tickets only stay on the visitor's own device.
