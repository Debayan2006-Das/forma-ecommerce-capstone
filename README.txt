FORMA — FULL-STACK DEPLOYMENT & PROJECT ARCHITECTURE
=====================================================

PROJECT
-------
A responsive e-commerce product catalog demonstration built with modular
HTML, CSS and JavaScript. It includes client-side hash routing, product
search, category filters, sorting, product detail pages and a persistent cart.

FOLDER STRUCTURE
----------------
index.html       Main HTML entry point and shared page shell
css/style.css    Responsive design system and component styles
js/products.js  Product catalog data
js/app.js       Routing, rendering, filtering and cart logic
assets/          Reserved for local optimized assets

RUN LOCALLY
-----------
1. Extract the ZIP and keep the folder structure unchanged.
2. Open the folder in Visual Studio Code.
3. Run index.html with the Live Server extension, or open it in a browser.
4. Internet access is needed for the demo product photography hosted by Unsplash.

FEATURES
--------
- Modular frontend architecture (separate data, app logic and styles)
- Client-side routing with URL hash routes
- Product catalog with category filters, search and sorting
- Product detail pages
- Shopping cart with quantity updates and remove action
- Cart persistence using localStorage
- Responsive mobile, tablet and desktop layouts
- Lazy-loaded product images and responsive image URL sizing
- Accessible labels, keyboard-friendly controls and reduced-motion support

IMPORTANT SCOPE NOTE
--------------------
This is a frontend capstone/demo storefront. It does not include a server,
database, user accounts, payment gateway or real order processing. The
checkout button intentionally displays a demo message. Do not collect
real payment or customer information with this demo.

DEPLOY WITH GITHUB PAGES
------------------------
1. Create a public GitHub repository named forma-ecommerce-capstone.
2. Upload index.html, README.txt, css/ and js/ while preserving the folders.
3. Open repository Settings > Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Select main and /(root), then Save.
6. Wait for GitHub Pages to publish and open the provided public URL.

ALTERNATIVE DEPLOYMENT
----------------------
You can also import the repository into Netlify or Vercel as a static site.
No build command is required; publish the repository root.

CUSTOMIZE
---------
Edit product details in js/products.js. Add image files to assets/ and update
the corresponding image paths if you prefer not to use remote Unsplash images.
