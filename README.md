<div align="center">

  <img src="https://readme-typing-svg.demolab.com?font=Cormorant+Garamond&weight=600&size=36&duration=3000&pause=1200&color=E4C98F&center=true&vCenter=true&width=720&lines=Sidhivinayak+Jewellers;Beyond+Jewellery.+Into+Legacy.;3D+Luxury+Showroom+%C2%B7+WhatsApp-First" alt="Sidhivinayak Jwellers" />

  <p>
    <img src="https://img.shields.io/badge/Next.js-16_App_Router-090A0C?style=for-the-badge&logo=next.js&logoColor=E4C98F" alt="Next.js" />
    <img src="https://img.shields.io/badge/Three.js-React_Three_Fiber_v9-090A0C?style=for-the-badge&logo=three.js&logoColor=E4C98F" alt="Three.js" />
    <img src="https://img.shields.io/badge/TypeScript-5-090A0C?style=for-the-badge&logo=typescript&logoColor=E4C98F" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-090A0C?style=for-the-badge&logo=tailwind-css&logoColor=E4C98F" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/WhatsApp-Click--to--Chat-090A0C?style=for-the-badge&logo=whatsapp&logoColor=E4C98F" alt="WhatsApp" />
  </p>

  <p>
    <em>A futuristic luxury jewellery digital showroom combining interactive 3D presentation, editorial storytelling, and WhatsApp-first concierge conversion.</em>
  </p>

</div>

---

## ✨ Key Highlights

- **Cinematic 3D Hero (`JewelleryHeroScene`)** — Sculpted 18K/22K solitaire ring with multi-faceted brilliant-cut diamond, procedural studio softbox lighting (zero external HDRI fetch), frame-rate independent scroll choreography (`THREE.MathUtils.damp`), pointer tilt, and automatic off-screen pause.
- **Interactive 360° Product Viewer (`JewelleryModelViewer`)** — On-demand rendering (`frameloop="demand"`), touch-friendly orbit rotation, pinch/scroll zoom, camera reset, and fullscreen mode.
- **WhatsApp-First Conversion Engine** — Pre-filled Click-to-Chat (`wa.me`) links for general, collection, product-specific, and private showroom appointment enquiries.
- **Luxury Design System** — Obsidian (`#090A0C`), Graphite (`#17191C`), Antique Gold (`#B99555`), Champagne (`#E4C98F`), and Warm Ivory (`#F2EBDD`) paired with `Cormorant Garamond` and `Manrope`.
- **Performance & Accessibility** — Dynamic `ssr: false` 3D loading, `prefers-reduced-motion` support, responsive `next/image` `sizes`, and `44px+` touch targets.

---

## 🗺️ Route Architecture

| Route | Purpose |
| :--- | :--- |
| `/` | Cinematic 3D hero, curated exhibitions, signature pieces, craftsmanship & showroom |
| `/collections` | All jewellery collections |
| `/collections/[slug]` | Collection detail & pieces |
| `/jewellery/[slug]` | Interactive 3D product viewer, specifications & WhatsApp enquiry |
| `/our-story` | Maison heritage & values |
| `/craftsmanship` | Atelier & karigari storytelling |
| `/showroom` | Physical showroom details, directions & appointment form |
| `/contact` | Concierge contact & enquiry |
| `/privacy` | Privacy policy |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Edit .env.local with your NEXT_PUBLIC_WHATSAPP_NUMBER and NEXT_PUBLIC_SITE_URL

# 3. Run development server (accessible on LAN/mobile)
npx next dev -H 0.0.0.0 -p 3000

# 4. Production build
npm run build
```

---

## 🔧 Asset & Client Configuration Guide

- **Showroom & Contact Details**: Update `SHOWROOM_INFO` in `data/showroom/index.ts`.
- **Collections & Products**: Update `COLLECTIONS` in `data/collections/index.ts` and `PRODUCTS` in `data/products/index.ts`.
- **3D Models**: Replace `PrototypeRingMesh` in `components/3d/PrototypeRingMesh.tsx` with your compressed `.glb` model via `useGLTF`.
- **Photography**: Replace placeholder images in `public/images/` with optimised `.webp` / `.avif` studio photographs.

### Adding a New Product & Photos
1. Place product photos (`.webp` or `.avif`, e.g. `ring-001-front.webp`) inside `public/images/`.
2. (Optional) If you have a compressed 3D model, place it in `public/models/` (e.g. `public/models/ring-001.glb`).
3. Add a new entry to `PRODUCTS` in `data/products/index.ts`:
   - Set `id`, `name`, `slug`, `category`, `collectionSlug`, `collectionName`, `shortDescription`, `detailedDescription`, and `imageGallery: ["/images/ring-001-front.webp"]`.
   - Optionally include `purity`, `grossWeight`, `netWeight`, `stoneDetails`, `hallmarkId`, `occasions`, `communities`, and `glbModelUrl`.
   - Omit `isDemoContent` (or set `isDemoContent: false`) so the product appears in production.
