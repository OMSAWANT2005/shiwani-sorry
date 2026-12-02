# Shiwani Sorry Website 💗

A mobile-first friendship apology mini-site built with HTML, CSS and vanilla JavaScript.

## Run locally
Open `index.html` in a browser. No build tools or dependencies are required.

## Customize the name
Open the site with `?name=YourName`, for example:
`https://YOUR-USERNAME.github.io/shiwani-sorry/?name=Ananya`

You can also enter a name and select a photo on the welcome screen. The photo is previewed locally in the browser and is not uploaded anywhere. To change the default name, edit the default text in `index.html`.

## Deploy with GitHub Pages
1. Create a new public GitHub repository named `shiwani-sorry`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to publish the site. The URL appears in the Pages section.

## Deploy with Netlify
Drag the project folder (or its ZIP contents) into Netlify Drop, or connect the GitHub repository.

## Notes
- The music button generates a tiny synthesized melody only after the user taps it; no audio file is downloaded.
- The NO button dodges touch/pointer interaction.
- Reduced-motion preferences are respected.
- The layout is optimized for narrow portrait screens and avoids horizontal scrolling.

## 3D teddy animation update
The teddy is now built from layered CSS shapes with soft radial gradients, plush-style highlights and shadows, subtle 3D tilt, floating movement, blinking eyes and a pulsing heart. The sorry screen has a tilted/sad teddy pose and the celebration teddy dances. The effect is CSS-only and does not require an external 3D library or model download.
