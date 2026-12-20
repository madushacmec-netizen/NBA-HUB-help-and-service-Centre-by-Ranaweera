# Ranaweera's Community Service Center — NBA-HUB

A responsive, professional landing page for your two NBA-HUB projects. It includes live website previews, project links, service cards, and a request/report form.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive design
- `script.js` — mobile menu and request form behavior

## Preview locally
Open `index.html` in a browser. For best results, use a simple local web server or GitHub Pages.

## Publish with GitHub Pages
1. Create a new GitHub repository for this service-center website.
2. Upload `index.html`, `styles.css`, `script.js`, and this README.
3. In repository Settings → Pages, choose the branch and root folder.
4. Save and open the Pages URL.

## Configure the request form
The form is privacy-friendly: it opens an email draft for the visitor to review and send. It does not store messages or send them silently.

1. Open `script.js`.
2. Replace `REPLACE_WITH_YOUR_SUPPORT_EMAIL` with an email address you control.
3. Save and publish again.

Do not publish a personal home address, passwords, private keys, or other sensitive information. Consider asking a parent/guardian to help choose and manage the public contact email.

For a true online ticket system that stores submissions and lets you manage them in a dashboard, you will need a trusted backend and spam protection. Do not put secret API keys in front-end JavaScript.

## Sign-in buttons
The two project buttons intentionally open the relevant websites. They are not OAuth sign-in buttons. Google or GitHub sign-in must be configured separately in the authentication system used by each website (for example, Firebase Authentication with the provider enabled and authorized domains configured). Never ask visitors to give you their Google/GitHub password.

## Live website previews
The project cards use iframes to display:
- https://nba-hub.xyz.lk/
- https://thestemarathon.github.io/NBA-HUB-Chess.com/

If either website blocks embedding, visitors can still use the Visit website links.

## Branding note
This is an independent community/student project and is not affiliated with or endorsed by the NBA or the company Connex Information Technologies. The visual direction uses a clean corporate layout as inspiration, not copied assets or branding.
