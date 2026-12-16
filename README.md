# Appalachian Growth Solutions — Homepage (Next.js)

Premium marketing homepage for AGS. Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lenis.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 20 or newer.

## Project structure

```
app/
  layout.tsx        Header + footer, fonts (Geist), SEO metadata, Organization JSON-LD
  page.tsx          Homepage: puts the sections in order
  globals.css       Design tokens (colors, fonts, shadows) + utilities
  icon.svg          Favicon (AGS ridge mark)
components/
  layout/           Header, MegaMenu, ProductIcon, Footer, SmoothScroll (Lenis)
  home/             Hero, HeroWave, GradientRibbon, LogoMarquee, ProductStack, ProductMockups,
                    ScrollStory, StoryCubes, GrowthStack, StackDevices, Ecosystem, EcoIcons, Services, CaseStudies, Stats,
                    Testimonials, FinalCTA
  ui/               Button, Reveal, Counter, SectionHeading, Logo, Icons
lib/content.ts      ALL text, products, services, stats and links in one file
```

## Things you need to replace (search for "TODO")

| Where | What |
|---|---|
| `lib/content.ts` → `stats` | Websites launched, dealers, keywords ranked, leads generated |
| `lib/content.ts` → `testimonials` | Real client quotes, names and roles (currently clearly marked placeholders) |
| `lib/content.ts` → `caseStudies[].result` | One real result line per project |
| `lib/content.ts` → `site.email`, `footer.socials` | Public email + social profile URLs |
| `app/layout.tsx` → `sameAs` | Same social URLs for Google's structured data |
| `components/home/LogoMarquee.tsx` | Swap text names for real client logo SVGs |
| `components/home/CaseStudies.tsx` | Swap CSS mockups for real project screenshots (put them in `public/`) |
| `components/layout/Footer.tsx` | Connect the newsletter form to your email provider |
| All `href="#..."` links | Point to real pages as you build them |

Images: `next.config.ts` already allows `images.unsplash.com` for `next/image`. Add your own CDN host there if you use one, or put images in `public/`.

## How the scroll effects work

All scroll effects use **Framer Motion `useScroll` + `useTransform`** together with **CSS `position: sticky`**. There is no GSAP, so the bundle stays light and nothing fights Lenis for control of the scroll.

1. **Hero blue fan** (`HeroWave.tsx`). One curved sheet is drawn N times, each copy rotated a little more around a pivot on the top edge, so the blades fan out like a spiral and always cover the right side. Change `COLORS`, `N`, `STEP` (degrees between blades) or `PIVOT` to restyle it. The whole fan sways slowly and pauses when off-screen.

   **Warm gradient ribbon** (`GradientRibbon.tsx`, used in the final call-to-action). Layered SVG bands with a fine diagonal line pattern drift slowly through CSS keyframes (`drift` in `globals.css`). An IntersectionObserver pauses the animation when the ribbon is off-screen. The colors are the `<stop>` values in the gradients. 

2. **Product stacking cards** (`ProductStack.tsx`, Salesforce-style). Each card sits in a sticky wrapper one screen tall. While the section scrolls, cards underneath scale down to `1 - (cards left × 0.045)` and get a dark overlay (`dim`).
   - The `* 22px` in `top` sets how far each tab peeks out.
   - Change `0.045` to make the shrink stronger or weaker.

3. **Pinned story with 3D cubes** (`ScrollStory.tsx` + `StoryCubes.tsx`). The section is `400vh` tall and the inner panel is sticky. Scroll progress picks the active step (or click a pill to jump to it). The copy swaps, and real CSS 3D cubes (six faces each) glide into that step's formation:
   - 01 four cubes around a small core, 02 a row of four with the chosen one lifted and the core in its place, 03 four cubes around the glowing core, 04 a rising staircase topped by the core. All cubes and the core stay visible in every step and move on one shared ease (`MOVE`), so changes are pure movement with no pop-in.
   - The cluster sways slowly (`sc-sway`) and each cube floats (`sc-float`).

   Edit `FORMATIONS` in `StoryCubes.tsx` to move cubes, or `S` to resize them. On mobile each card shows its own small formation.

4. **AGS Automotive showcase** (`GrowthStack.tsx` + `StackDevices.tsx`). "One platform for your entire dealership."
   - A realistic laptop and phone show the dealer platform with real car photos.
   - 11 feature cards surround them: 3 above, 4 on each side. A soft blue halo sits behind the devices and a strip of outcomes runs underneath.
   - The section is `280vh` tall with a sticky stage. As it scrolls in, the headline fades away and the cards pop out from behind the devices in every direction. The top row flies up into the space the headline leaves. Scrolling up reverses it.
   - The stage auto-scales (`STAGE`, `Y_SHIFT`) to fit any screen.

   Edit `FEATURES` (text, icon, x/y) and `OUTCOMES` to change content. Dashboard numbers are demo data.

5. **Growth ecosystem** (`Ecosystem.tsx`). "A Smarter, Connected Workflow." is built from seven glass shelves, real CSS 3D plates with thickness, each with an icon and a pill. When the section enters the screen:
   - the shelves slide in from the left one by one,
   - then the pills slide in from the right one by one, title first and then the description.

   The shelves keep floating gently (`eco-float`). The 3D-style icons are original SVGs in `EcoIcons.tsx`. Edit the `STEPS` array to change text or icons. The last step is green. The block auto-scales so the section fits one screen.

6. **Reveal / Counter.** Sections fade up once with `whileInView`, and the numbers count up the first time they are seen.

Accessibility and performance:
- With `prefers-reduced-motion`, Lenis is turned off, scrubbing and parallax are disabled, and CSS animations stop.
- Lenis is also skipped on touch devices, which already scroll smoothly.
- Fonts load locally through the `geist` package, so there is no layout shift and no request to Google Fonts.
