# plantED website (v2)

The redesigned plantED site: React 19, Vite and Tailwind CSS v4.

## Run it

```bash
npm install      # or: pnpm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files go to dist/
```

Upload the contents of `dist/` to the host, the same way as before.

> If the host serves plain files (cPanel, DreamHost and similar), add an `.htaccess` file to `dist/` so links like `/about` work when the page is refreshed:
>
> ```
> RewriteEngine On
> RewriteCond %{REQUEST_FILENAME} !-f
> RewriteRule ^ index.html [L]
> ```

## Where to edit things

| What | File |
| --- | --- |
| Phone, email, Instagram, location | `src/data/site.js` |
| Services, projects, stats, testimonials, client list | `src/data/content.js` |
| News updates, videos and job listings | `src/data/insights.js` |
| Colours and fonts | `src/index.css` (the `@theme` block) |
| Page layouts | `src/pages/*.jsx` |

## Contact form

The form sends messages through [FormSubmit](https://formsubmit.co) to the email address in `src/data/site.js`.
**The first time someone submits the form, FormSubmit emails an activation link to that address. Click it once,** and every message after that is delivered.

## What changed from v1

- New design: Bitter and Fira Sans type, a palette taken from the orchards (leaf green, avocado flesh, red murram soil), and editorial layouts built around plantED's own photos.
- New homepage section showing an orchard's path from grafted seedling to first harvest, plus an "In the orchard" photo gallery.
- New photos from the plantED photo library (orchard rows, fruit, pollination, packhouse) in the hero, page headers and gallery.
- Photos converted to WebP: about 5.5 MB in total, down from roughly 40 MB.
- Logo trimmed to the tree mark, without the phone number, and given a light version for the footer.
- Bugs fixed:
  - the contact form "sent" on any click and never actually sent anything
  - toast messages never appeared
  - several animations were broken by typos (`inital`, `whileInview`)
  - there were two different street addresses
  - the newsletter box did nothing
- Accessibility: skip link, visible keyboard focus, labelled form fields with error messages, alt text on images, and reduced motion respected.
- A 404 page for unknown links.

## Adding phone videos

1. Export the video from your phone as **MP4**. Keep it under about **1 minute and 20 MB**. For a smaller file, use a free tool such as HandBrake with the "Fast 720p30" preset.
2. Put the file in `public/videos/` (create the folder), e.g. `public/videos/nursery-tour.mp4`.
3. Add an entry to the `videos` list in `src/data/insights.js` (there's a commented example). Set `vertical: true` for videos filmed upright.

Videos then appear in two places: a **"From the field"** band on the homepage (the first three) and on **Insights → Updates** (all of them). A video only downloads when someone presses play, so it doesn't slow the page down.

For many or long videos, upload them to YouTube instead and ask for an embed version of this section, so the site stays fast.

## v2.1 changes (after reviewing WAO, Kakuzi and avocado.ke)

- Brighter colours: fresh leaf green, deep orchard green, lime highlights and butter-cream bands. The page base is now white.
- Original logo restored, unchanged, in the menu and footer.
- Hero rebuilt as a split layout so the photo shows at its real resolution (sharp, no zoom or stretching), with a lime fact card.
- Wavy section edges, as on WAO.
- Testimonials in a lime-framed card with dot navigation, as on avocado.ke.
- New **Insights** menu with **Updates** (news cards and videos) and **Careers** pages, and a "Latest from plantED" news strip on the homepage, as on Kakuzi.
- Gallery: the blurry aerial photo taken through a plane window was replaced.

## v2.2 changes

- Homepage hero: the new sunrise field photo fills the screen, with the text on a panel to one side (Kakuzi style) so the landscape stays visible.
- Every inner page (About, Services, Projects, Contact, Updates, Careers) opens with a full-width photo banner and the title over it, like the original planted.co.ke.
- About: "What drives us" is replaced by the three-part film series in `public/videos/`. Short silent previews loop on the page; pressing play opens the full film full screen, and it runs on to the next part (1 → 2 → 3 → 1) until closed. The team photo and the photo of two people walking were replaced with orchard photos.
- New "Follow us on social media" section (WAO style) on the homepage, after the client list, and on the Contact page. The "Planning a new orchard…" band was removed from the homepage. Contact form made more compact.
- Scrolling photo strips: Services (each photo tagged with its service), About and Projects. Hovering pauses them.

### Social links
Edit `socials` in `src/data/site.js`. Only links that are filled in show up.

### Replacing the story films
Swap the files in `public/videos/` (keep the same names), or edit `storyVideos` in `src/components/VideoStory.jsx`.
The `_preview.mp4` files are 10-second silent clips that loop on the page. To make a new one with ffmpeg:
`ffmpeg -ss 4 -t 10 -i input.mp4 -an -vf "scale=640:-2,fps=24" -c:v libx264 -crf 30 -movflags +faststart -pix_fmt yuv420p output_preview.mp4`

## v2.3 changes

- Homepage hero now uses plantED's own orchard photo (`hero-home.webp`, lightly sharpened and colour-balanced). The AI-generated image was removed.
- Services banner uses the nursery photo (`banner-services.webp`).
- The "Planning a new orchard…" band was removed from every page.
- The story films were replaced with the new 720p versions (about 21 MB in total instead of 43 MB). The looping previews and poster frames were rebuilt from them.
