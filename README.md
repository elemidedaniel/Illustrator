# Elemide Daniel: illustration portfolio

React, Vite, Tailwind CSS, React Router, Framer Motion and Lucide.

## Run it
Needs Node 22.12 or newer.

    nvm use
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production files in dist/
    npm run preview    # check the production build

## Structure
    public/images/     artwork (WebP, full size and -thumb)
    src/data/          projects.js, profile.js, images.json (image sizes)
    src/components/    Header, Footer, Picture, ProjectGrid, Lightbox, BriefForm
    src/pages/         Home, Work, Project, About, Contact, NotFound

## Add a project
1. Save `name.webp` (longest side 2000px) and `name-thumb.webp` (900px) in `public/images`.
2. Add their pixel sizes to `src/data/images.json`.
3. Add an entry in `src/data/projects.js`. `featured: true` puts it on the home page.

## Settings (.env)
- `VITE_CONTACT_EMAIL`: the address shown on the Contact page. Hidden while empty.
- `VITE_SITE_URL`: your live address. Used by the sitemap, robots.txt and social preview.
- `VITE_FORMSPREE_ID`: optional. Create a form at formspree.io and paste its ID to show the contact form.

Never put a secret key in a `VITE_` variable.

## Deploy
1. Create an empty GitHub repository, then:

       git init && git add . && git commit -m "Illustration portfolio"
       git branch -M main
       git remote add origin <your-repository-url>
       git push -u origin main

2. In Vercel, import the repository (preset: Vite).
3. Add `VITE_CONTACT_EMAIL` and `VITE_SITE_URL` in Vercel's environment variables, then deploy.
4. Optional: add your own domain under Settings, then Domains, and update `VITE_SITE_URL`.

## Before launch
- [ ] Contact email added
- [ ] Phone number confirmed on WhatsApp
- [ ] Pump bottle dimensions checked
- [ ] Permission confirmed for client work
- [ ] Client, role and tools added to each project
- [ ] Motorcycle drawing (RE badge) labelled as a personal study unless commissioned
- [ ] Social links checked
- [ ] Tested on a real phone

## Contact page
The brief form opens WhatsApp or the visitor's email app with the message filled in, so it needs no server. Phone and WhatsApp numbers are in `src/data/profile.js`.
