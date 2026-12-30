# Abundance Scan website

The pages at [abundancescan.maslowcnc.com](https://abundancescan.maslowcnc.com): the app's home page, its support page and its privacy policy. The app links to the last two, so keep `/support/` and `/privacy/` where they are.

It's plain HTML and CSS with no build step. To see changes before publishing, run `python3 -m http.server` in this folder and open http://localhost:8000.

When you change `assets/style.css` or `assets/compare.js`, raise the `?v=` number where the pages load them, so browsers fetch the new version.

The room, the scan and the finished bookshelf on the home page are simulated, and the captions say so. The bookshelf was modeled in Abundance on `assets/sample-wall-scan.glb`, which visitors can download.
