# Wildlife Photography Portfolio

A one-page portfolio for a wildlife photographer by Syed Mohamed Meeran, *Stories in Pixels* (Instagram: [@storiesinpixels_24](https://www.instagram.com/storiesinpixels_24)).

## What's inside
- **Hero banner** with a slow-zoom photo and a link to Instagram
- **Gallery** with category filters (Birds, Big Cats, Mammals, …)
- **Lightbox**: click a photo to see its story, location and camera settings (camera, lens, aperture, shutter, ISO). Fellow photographers love this.
- **Field Notes**: short stories behind the shots
- **About** section with an ethical-practice statement
- **Gear** section
- **Connect**: prints, workshops and licensing, plus Instagram buttons

## How to add the real photos
1. Save the photos into `images/` (JPG, about 2000px on the long side, under 500 KB each).
   - `images/hero.jpg`: the large banner photo
   - `images/portrait.jpg`: the photographer's portrait for the About section
2. Open `data.js` and, for each photo, set `src` to its file name and replace the sample title, place, story and camera settings.
3. Edit the About text and the numbers in the stats bar in `index.html`.

A missing photo shows a coloured placeholder, so the site never looks broken while you fill it in.

## View it
Open `index.html` in a browser. To put it online for free, use GitHub Pages (move these files to the repo root or a `docs/` folder, then Settings → Pages), Netlify or Vercel.
