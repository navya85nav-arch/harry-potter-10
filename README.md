# Navya's Hogwarts-inspired portfolio

A responsive multi-page personal portfolio built with HTML5, CSS3, and vanilla JavaScript.

## Included pages
- `index.html` — Home
- `about.html` — About Navya
- `skills.html` — Learning-focused skills / spellbook
- `projects.html` — Four project cards with GitHub links
- `journey.html` — Learning journey timeline
- `gallery.html` — Personal photo and fantasy-artwork gallery with lightbox
- `contact.html` — Validated demo contact form and public profile links
- `details.html` — All key details in one place
- `signature.html` — Decorative digital signature page
- `startup.html` — Beginner-friendly setup guide

## Run in VS Code
1. Extract the ZIP.
2. Open the `navya_hogwarts_portfolio` folder in VS Code.
3. Open `index.html` in a browser, or use the Live Server extension for a local preview.
4. Use the navigation to explore the other pages.

## Your images
- `images/profile.webp` is the uploaded photograph used as the profile photo.
- `images/magical-portrait-artwork.webp` is the supplied fantasy-style portrait artwork used in the Hogwarts-inspired hero.
- Project thumbnails in `images/projects/` are original illustrations, not repository screenshots.
- Add more personal pictures to `images/gallery/` and update `gallery.html` to include them.

## Edit your content
- Personal text and page content: edit the relevant `.html` file.
- Colours, layout, typography, and animations: edit `css/style.css`.
- Navigation, reveal effects, flashlight toggle, ripple, gallery lightbox, and form validation: edit `js/script.js`.
- Project links: edit the matching cards in `projects.html`.

## Contact form
The contact form currently performs browser-side validation only. It does not send or store messages. Connect a trusted form backend/service before using it to receive messages. No private phone number or email address is published.

## GitHub Pages
1. Create a new repository on GitHub.
2. Upload all files and folders from this project (keep the folder structure).
3. Open the repository's **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. Open the URL shown in the Pages settings.

## Effects and accessibility
- Page opening uses a short burgundy/gold transition wash and progressive CSS View Transitions where supported.
- The loader percentage is a visual progress indicator based on page readiness, not a server download percentage.
- Flashlight mode uses a fixed centre spotlight and does not follow the mouse.
- Pond ripple appears on deliberate clicks on empty page space.
- A scroll-linked gold pour trail, a slow text-follow marquee, and a photo-trail layout add motion without following the pointer.
- Page transitions include a subtle glass-shard-inspired visual overlay.
- The browser's default cursor is unchanged.
- Reduced-motion preferences disable or simplify non-essential motion.

## Notes
This is a static website. The Google Fonts links require an internet connection; system font fallbacks are included. All page navigation and project/social links are ordinary links and remain usable if animations are unavailable.
