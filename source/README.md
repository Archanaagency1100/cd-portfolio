# Charanjeet Dhiman portfolio

## Hosting

The main folder contains index.html. Upload the public HTML files and the assets, data and know-me folders together to the domain’s document root. On cPanel, this is often public_html. Keep the source folder on your computer. The separate upload ZIP includes only the public files.

To preview locally, run `python3 -m http.server 8080` from the folder containing index.html, then visit http://localhost:8080/. On Windows you can use `py -m http.server 8080`. The blog feed requires HTTP or HTTPS.

## Editing the website

- Edit source/build.js for the header, footer, portfolio items and page templates.
- Edit source/biography.md for Know Me. Preserve its chapter order, paragraph breaks, table and separators. The renderer uses source/biography.js and source/portrait.svg.
- Edit source/foundation.html for the Social Work essay and the foundation link.
- Run `node source/build.js` from the main folder with Node.js 20 or newer. It writes the HTML pages, know-me/index.html and assets/js/projects.js directly in this layout. Edits made directly to these generated files will be overwritten on the next build. Hosting requires no Node.js installation.
- Edit CSS in assets/css and browser scripts in assets/js. Keep assets/images, assets/fonts, assets/vendor and data in place when rebuilding. These include local fonts, Bootstrap and Lenis. Videos use external providers.
- The theme toggle remembers the visitor’s selection via assets/js/theme.js. Theme styles are in assets/css/theme.css.

## Blog


Set BLOG_ENDPOINT in assets/js/blog.js to a public read-only endpoint. The initial data/posts.json intentionally contains an empty array. Don't put CMS credentials in the front end. For WordPress, use a same-origin path such as /wp-json/wp/v2/posts?status=publish&_fields=title,excerpt,date,link. If deployed separately, permit the site origin on the API. The blog accepts an array or an object with a posts array. Supply title, link (or url), optional excerpt, and ISO date. WordPress rendered fields are converted to plain text. Article links open on the CMS. The endpoint controls sort order and how many posts are shown.

## Editorial references and release checks

- https://charanjeet.com/ and https://charanjeet.com/contact/ for biography, business contacts, social links and editorial photography.
- https://charanjeet.com/projects/ for project categories, Indian Navy calendar photography, acting and voice-over. The calendar credit is self-reported. The jury role is documented at https://charanjeet.com/portfolio-item/punjab-animation-awards/ and the workshop at https://charanjeet.com/portfolio-item/chandigarh/.
- https://charanjeet.com/emmanuel-hospital-association/ and https://charanjeet.com/articles-news/ for the editorial.
- https://1100.in/ for agency history and the founder photograph at https://1100.in/assets/img/founder_agency.png. The homepage displays the original file with an SVG crop and CSS grayscale. The closing biography portrait and link previews use the AWDORG committee photograph. The homepage combines Inter, Anton and Ms Madi. The portrait file is unchanged and rendered with a CSS tone adjustment.
- https://anythingwilldo.org/about and https://anythingwilldo.org/executive_committee for foundation history, portrait, quote and leadership. The Dugri opening is listed on https://anythingwilldo.org/. Training sources include https://anythingwilldo.org/project-educate/media-center-excellence and https://anythingwilldo.org/project-educate/centres.
- https://unsplash.com/@charanjeet_dhiman and https://vimeo.com/charanjeet for photography and film. Portfolio images use descriptive captions. Individual media IDs are recorded in the projects array. Verify the use of third-party campaign and institutional images before public release.

For migration, confirm legacy WordPress route mappings, add permanent redirects for retired URLs, set canonical URLs and absolute social images for the chosen domain, and test the approved blog feed before switching traffic.

## Portfolio update, 22 December 2026

- Agency production history and the number of brands are agency-wide figures from https://1100.in/. The number of Project Educate centres refers to openings, based on the 7 September launch at https://www.anythingwilldo.org/activity-details.php?slug=anything-will-do-launches-its-54th-project-educate-centre-in-dugri-punjab. The foundation's general counter and its dated announcement differ.
- The National Journalism Award claim was removed because its linked AWDORG PDFs are unavailable. The IIMA nomination is linked to Charanjeet’s original announcement: https://www.linkedin.com/posts/cj24x7_indian-independent-music-awards-iima1stedition-activity-6898180404348870656-GF3Y.
- Agencyeleven100’s film credits and video stills come from https://www.youtube.com/watch?v=FkxdhL4mrv0 and https://www.youtube.com/watch?v=g3zPBNcnxXA. Bestlife is listed on https://vimeo.com/383021739. Music credits are from https://www.haidakhandisamaj.in/music-gallery/.
- The education funding post is at https://www.linkedin.com/posts/cj24x7_csr-corporatesocialresponsibility-digitalliteracy-activity-7465043195018514432-b2yJ. New editorial details do not rely on inaccessible Facebook or Instagram posts.
- Local Latin font subsets from Google Fonts are licensed under the SIL Open Font License. See assets/fonts/anton.txt and assets/fonts/msmadi.txt.

The Project Educate goal of 100 centres comes from the foundation’s proposal at https://www.anythingwilldo.org/wp-content/uploads/2025/08/Project-Educate-Profile-Proposal.pdf .

## Social Work and Achievements

The Social Work page retains the impact.html address. The first-person essay draws on Charanjeet’s biography and his editorial *When a Nation Serves, It Heals*. His reflections have been adapted for the website. Have Charanjeet review the wording before public release.

Both recognition sections use the recognition list in build.js. The foundation’s founder profile reports the award. Its year and issuing body have not been independently confirmed. The two press features link directly to Hindustan Times and Maps of India. The calendar photograph, jury role and editorial are in Work.
