# Tree Brothers — static site
# Works on Apache (cPanel), GitHub Pages, Netlify and Cloudflare Pages as-is.

# ---------- Local development ----------
Option 1: just open index.html in a browser.
Option 2: python3 -m http.server 8080  →  http://localhost:8080

# ---------- Deploying to cPanel ----------
1. Upload every file and folder in this ZIP into your public_html
   (keep the folder structure: assets/, index.html, services.html, …).
2. Point your domain's document root at public_html.
3. Done — no build step, no database, no server code.

# ---------- Deploying to Netlify / Cloudflare Pages ----------
Drag-and-drop the extracted folder into the dashboard, or connect the
repository: the site is plain static files with no build command needed.

# ---------- The contact form ----------
The enquiry form works out of the box: submitting opens the visitor's email
app with a pre-filled message addressed to admin@treebrothers.co.nz.
This needs no backend and works on any static host.

If you would rather have the form submit silently (no email app), connect a
free form endpoint such as Formspree, Basin or Web3Forms:
1. Create a form on the provider's site and copy the endpoint URL.
2. In contact.html and index.html find  <form class="coupon__form"
   id="quote-form" action="#" method="post">
3. Replace  action="#"  with your endpoint URL, e.g.
   action="https://formspree.io/f/yourformid"
4. In assets/js/main.js delete the block marked
   "contact form: builds a real mailto enquiry" (the submit handler),
   so the browser performs a normal form POST to the endpoint.

# ---------- SEO ----------
- sitemap.xml and robots.txt assume the site lives at https://treebrothers.co.nz/
  If you host it on a different domain, update both files and the
  <link rel="canonical"> + og:url tags in each page's <head>.
- LocalBusiness structured data on index.html contains only verified
  business facts (phone, email, hours, base, socials).

# ---------- Credits ----------
All photography is Tree Brothers' own (from treebrothers.co.nz).
The Tree Brothers logo is the original file, included at
assets/original/Tree_Brothers_Logo.png (untouched) and
assets/img/logo-emblem.png (transparent margins trimmed only).
Typeface: Hanken Grotesk (SIL Open Font License), self-hosted in
assets/fonts/ — no external font requests.
