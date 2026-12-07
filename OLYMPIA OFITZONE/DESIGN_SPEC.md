# Olympia Ofitzone — Design Specification & Reference Blueprint

Analyzed from `https://fitonist-app.webflow.io/` and adapted for **OLYMPIA OFITZONE** (Lucknow's largest health & fitness network, est. 2000, 13+ centers, 25,000+ members) using authentic business data and photos from `https://sites.google.com/view/ofitzone/home`.

---

## 1. Layout & Section Architecture
- **Reference Structure (`fitonist-app.webflow.io`)**:
  - Full-bleed dark canvas (`#000000`) framing oversized rounded containers (`border-radius: 3.13rem` / `48px–50px`) and alternating dark-to-light-to-dark visual cadence.
  - **Header / Nav Behavior**: Fixed centered top dock (`border-bottom-left-radius: 2.8rem`, `border-bottom-right-radius: 2.8rem`, surface `#1F1F1F`), 3-zone layout (Brand mark left, concise nav links center, action CTA right). Stays pinned on scroll with subtle elevation and backdrop blur.
  - **Max-Widths & Spacing**: Wide container insets (`4.8rem` desktop horizontal padding, `1280px–1360px` max content width), generous vertical section rhythm (`5.5rem`–`8rem` padding), `1.5rem–3.2rem` grid gaps.
  - **Section Order Adapted for Olympia Ofitzone**:
    1. **Top Floating Dock Header**: Iconic Olympia Ofitzone red-ring logo + 5 single-line links (`Programs`, `Gallery`, `Story`, `Centers`, `Contact`) + `Book Free Trial` CTA.
    2. **Hero Showcase Card**: Luminous warm earthy rounded hero frame (`border-radius: 2.75rem`) with bold centered display headline, dual actions (`Book Free Trial` / `Explore 13 Centers`), and layered real gym showcase visuals with subtle scroll parallax.
    3. **Menu Highlights (Programs & Training Zones)**: Dark obsidian split layout (left: stacked display headlines & interactive discipline list; right: structured training menu cards with real gym imagery, duration, and target focus).
    4. **Define Your Goal (Interactive Kinetic Rows)**: Full-width interactive typographic bands (`Build Muscle & Strength`, `Fat Loss & Conditioning`, `Athletic Performance`, `Mindful Mobility & Wellness`) with smooth gradient reveal on hover/select.
    5. **Gallery & Club Spaces (Light Contrast Band)**: Warm linen `#F4EFE6` full-bleed contrast band echoing Fitonist's rotating card section — interactive training-zone tabs on left, gently tilted real Olympia Ofitzone gym photo cards on right, plus filterable lightbox gallery.
    6. **Our Story & Core Leadership**: Dark obsidian dual bento cards detailing the journey from 2000 to 25,000+ members across Lucknow, featuring the Founder portrait and the 8-member Core Leadership team (`Anupama Singh`, `Ram Kumar Singh`, `Rachel Singh`, `Shivani Singh`, `Ankit Singh`, `Amit Singh`, `Stuti Singh`, `Vinay Diwakar`).
    7. **Member Stories (Fanned Stacked Review Deck)**: Fitonist's signature interactive fanned card stack in warm earthy tones with circular prev/next navigation.
    8. **Interactive Lucknow Map & 13+ Centers + Membership Plans**: Interactive geographic map of Lucknow plotting all 13 verified Olympia Ofitzone branches (searchable/filterable with real addresses, branch phone numbers, real gym photos, and Google Maps / WhatsApp links), paired with Fitonist's 3-column membership tier cards (`Free Trial`, `Monthly`, `Annual`).
    9. **Final CTA & Contact Section + Split Footer**: Rounded warm earthy CTA + validated Trial & Inquiry form, followed by Fitonist's two-column dark footer with Head Office details (`KDT Plaza, Ram Ram Bank Chauraha, Sector Q, Aliganj, Lucknow 226024`), phone `+91 93074 13571`, email `ofitzone@gmail.com`, and `@ofitzone_official`.

## 2. Typography
- **Reference (`fitonist-app.webflow.io`)**: `Wix Madefor Display` (headings) + `Satoshi` (body).
- **Free Google Fonts Pairing**:
  - **Display / Headings**: `Wix Madefor Display` (exact match, weights `600`, `700`, `800`).
  - **Body Copy**: `Plus Jakarta Sans` (closest geometric humanist match to Satoshi, weights `400`, `500`, `600`).
  - **Metrics / Numbers**: `JetBrains Mono` (`tabular-nums`) for center counts, hours, phone numbers, and pricing.
- **Type Scale & Hierarchy**:
  - Hero Display `h1`: `clamp(2.5rem, 5.2vw, 4.75rem)`, `font-weight: 700`, `line-height: 1.04`, `letter-spacing: -0.03em`, `text-wrap: balance`.
  - Section Headings `h2`: `clamp(2rem, 3.6vw, 3.5rem)`, `font-weight: 700`, `line-height: 1.08`, `letter-spacing: -0.025em`.
  - Card Titles `h3`: `1.35rem–1.75rem`, `font-weight: 700`, `line-height: 1.2`.
  - Body Copy: `1rem–1.0625rem` (`16–17px`), `line-height: 1.65`, `max-width: 65ch`.
  - Quiet Metadata: `0.8125rem` (`13px`), `font-weight: 500`, unboxed with `·` separators.

## 3. Color Palette
- **Fitonist Reference Hex Tokens**: `#000000` canvas, `#161616` cards, `#1F1F1F` nav dock, `#3E3E3E` hairlines, `#DADADA` / `#939398` secondary/muted text, `#FFFFFF` primary white, pastel cyan-lavender hero gradient (`#87E1C7 → #8CBDFC → #CAA1F9`).
- **Adapted Warm, Earthy, Calm Palette (OLYMPIA OFITZONE)**:
  - Primary Dark Canvas (60%): `#0F0E0C`
  - Elevated Dark Card Surface (30%): `#181613` | Nav Dock: `#1E1B18`
  - Hairline Borders: `#2D2823` (dark) / `#DDD3C3` (light)
  - Light Contrast Surface (Hero Card & Gallery Band): `#F4EFE6` with warm sandstone-ochre-sage atmospheric gradient (`#F2ECE1 → #E5D8C5 → #D6C4AB`)
  - Text on Dark: `#F7F3EC` (primary), `#B9B0A4` (secondary), `#8A8175` (muted)
  - Text on Light: `#171411` (primary), `#534A40` (secondary)
  - Brand Heritage Accent (10%, honoring original Olympia logo): Vermilion Terracotta `#C83226` (hover `#AD281D`)
  - Secondary Calm Earth Accents (Review Deck & Highlights): Warm Ochre `#C99252`, Eucalyptus Sage `#8EA38B`, Warm Terracotta `#C86D51`, Soft Clay `#D7C3A8`.

## 4. Imagery Style
- **Authentic Photography**: 100% real Olympia Ofitzone gym interiors, receptions, training floors, and founder portrait sourced from the existing site (`./images/...`, relative static paths).
- **Treatment**: Warm, subtle editorial grading (`contrast-[1.03] saturate-[0.94]`), generous radii (`20px–36px`), clean dark gradient scrims (`from-[#0F0E0C]/85 via-[#0F0E0C]/30 to-transparent`) wherever copy sits over imagery, `object-cover`, `16:9` hero/featured frames, `4:3` branch & gallery frames, `3:4` founder portrait.
- **Logo Fidelity**: Custom crisp vector recreation of Olympia Ofitzone's iconic dark-square red vertical oval 'O' sliced horizontally by bold white serif `OFITZONE` lettering, paired with the original mark reference.

## 5. Animations & Interactions
- **Page-Load Sequence**: Staggered hero headline, subtitle, CTA, and gym media reveal (`duration: 0.65s`, cubic-bezier `[0.16, 1, 0.3, 1]`).
- **Scroll Reveals & Parallax**: Viewport-triggered compositor-only reveals (`transform`, `opacity`) via `motion/react`, plus smooth scroll-linked subtle vertical parallax on the Hero showcase frame and tilted Gallery cards.
- **Interactive Hover & Transitions**: `180ms–280ms` smooth transitions (`cubic-bezier(0.16, 1, 0.3, 1)`), stacked review deck spring rotation/swiping, interactive Lucknow map pin selection, subtle continuous horizontal ticker of all 13+ Lucknow locations, and `prefers-reduced-motion` support.

## 6. Responsive Behavior
- **Breakpoints**: Desktop `>= 1280px` (full 1440px design baseline), Tablet `<= 991px` (2-col → stacked), Mobile `<= 767px` / `479px` (compact single-row top dock with slide-down drawer menu keeping sticky chrome `< 12%` of mobile viewport, 1-column grids, horizontal swipeable controls, `>= 44px` touch targets, zero horizontal overflow).
