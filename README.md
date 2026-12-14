# StayFinder

An interactive holiday-rental marketplace front end built with **HTML5, CSS3 and vanilla JavaScript** only: no frameworks, build step or backend.
The layout follows the familiar stays-marketplace pattern (pill search bar, category strip, square photo cards, multi-column footer) under its own name and coral accent.

## Features
- Destination search with suggestions, date pickers, adults/children/infants counters
- Category strip: Amazing views, Cabins, Beachfront, Farms, Amazing pools, Countryside, Trending, Tiny homes, National parks
- Filters panel (max price, minimum rating) and sorting (price, rating)
- Property cards with guest-favourite badge, rating, price, wishlist heart and photo carousel
- Detail modal with amenities and a nightly total based on the chosen dates
- Wishlist view, removable filter tags, empty states
- Wishlist and search preferences saved in `localStorage`
- Popular destinations, Trending stays, Recommended, Explore nearby, full footer
- Responsive at 1440, 1280, 768 and 375 px; keyboard accessible; respects reduced motion

## Run locally
Open `index.html` in a browser, or serve the folder:
```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Structure
```
StayFinder/
├── index.html   markup
├── style.css    design tokens, layout, responsive rules
├── script.js    sample data, rendering, interactions, storage
└── assets/      images/ and icons/ for your own files
```

## Images (local files)
Photos are read from `assets/images/<name>-1.webp` … `-4.webp` (up to four per property, 4:3). On load the page checks every file with the browser's load/error events and uses only the ones that exist; a property with no files shows a neutral house tile with its city name. Nothing is fetched from external sites.

Names used by the properties: `manali`, `goa`, `udaipur`, `munnar`, `kasol`, `jaisalmer`, `alleppey`, `ramnagar`, `pushkar`, `varkala`, `shoja`, `jaipur`, `coorg`, `gokarna`, `ranthambore`, `auli`. Optional small thumbnails for Explore nearby: `nearby-shimla.webp`, `nearby-rishikesh.webp` and so on (a letter tile shows when missing).

Use only photos you own, generate, or have a licence for. To prepare them, name your originals like `manali-1.jpg`, put them in one folder and run:
```bash
pip install pillow
python3 tools/prepare_images.py ~/my-photos     # crops to 4:3, writes assets/images/*.webp
```

## Host on GitHub Pages
1. Create a repository (for example `stayfinder`) and push these files to the `main` branch.
   ```bash
   git init && git add . && git commit -m "StayFinder" 
   git branch -M main
   git remote add origin https://github.com/<you>/stayfinder.git
   git push -u origin main
   ```
2. In the repository open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<you>.github.io/stayfinder/`.

## Notes
StayFinder is an independent demo. All properties, prices and reviews are fictional sample data.
