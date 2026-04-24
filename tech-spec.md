# Sellora — Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0.0 | UI framework |
| react-dom | ^19.0.0 | DOM renderer |
| vite | ^6.0.0 | Build tool |
| @vitejs/plugin-react | ^4.4.0 | Vite React plugin |
| tailwindcss | ^4.0.0 | Utility-first CSS |
| @tailwindcss/vite | ^4.0.0 | Tailwind Vite integration |
| typescript | ^5.7.0 | Type checking |
| @types/react | ^19.0.0 | React type definitions |
| @types/react-dom | ^19.0.0 | ReactDOM type definitions |
| three | ^0.172.0 | 3D scenes (hero carousel, text ring, color tunnel) |
| @types/three | ^0.172.0 | Three.js type definitions |
| gsap | ^3.12.0 | Animation engine, timelines, scroll-driven animations |
| lenis | ^1.2.0 | Smooth scroll with inertia |
| lucide-react | ^0.468.0 | Icon set (nav, features, footer, UI) |
| imagesloaded | ^5.0.0 | Image preload gating for 3D scenes |
| @types/imagesloaded | ^4.2.0 | imagesloaded type definitions |

GSAP plugins used (all included in `gsap` package, register at init): ScrollTrigger, Flip.

---

## Component Inventory

### Layout

| Component | Source | Reuse |
|-----------|--------|-------|
| Navigation | Custom | Single — fixed nav with scroll-driven glassmorphism, scroll-spy active link pill (GSAP Flip), mobile hamburger overlay |
| Footer | Custom | Single — 5-column footer with newsletter form |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Split layout: headline left, Three.js carousel right, stats bar bottom |
| BrandMarquee | Custom | CSS `@keyframes` infinite scroll, duplicated logo strip |
| FeatureSpotlight | Custom | Pinned scroll orbital gallery (Variant 1), 4 text overlay blocks |
| HowItWorks | Custom | 4-step card grid with staggered entrance |
| ProductShowcase | Custom | Pinned scroll orbital gallery (Variant 2, fan-out to flat carousel), 3 text overlay blocks |
| ModelBreakdown | Custom | Split: static content left, Three.js text ring right |
| Pricing | Custom | 3-tier card layout, Pro tier elevated |
| Testimonials | Custom | 2x2 testimonial card grid |
| CTASection | Custom | Full-viewport Three.js color tunnel background + overlay CTA |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| OrbitalGallery | Custom | FeatureSpotlight, ProductShowcase — shared scroll-driven gallery core; accepts variant prop for different animation profiles and text overlay configs |
| RevealText | Custom | All section headlines and subtext across the page — clip-mask word reveal with GSAP ScrollTrigger |
| SectionHeader | Custom | FeatureSpotlight, ProductShowcase, HowItWorks, Pricing, Testimonials — eyebrow/headline/subtext triplet with consistent layout |
| StepCard | Custom | HowItWorks — numbered card with hover lift |
| PricingCard | Custom | Pricing — plan card with feature list and CTA |
| TestimonialCard | Custom | Testimonials — quote card with rating stars |

### Hooks

| Hook | Purpose |
|------|---------|
| useLenis | Initializes Lenis, bridges to GSAP ScrollTrigger via RAF loop, exposes instance and velocity |
| useIntersection | IntersectionObserver wrapper for viewport-gated scene mounting |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Hero 3D Product Carousel | Three.js | Cylinder of 12 textured planes on circular XY path; mouse-drag Z-rotation with lerp damping; auto-rotate on idle timeout; PerspectiveCamera at z=6; alpha renderer overlays CSS gradient | 🔒 High |
| Scroll Orbital Gallery (×2) | GSAP ScrollTrigger + Flip | Pin container for `items.length × 180px`; single timeline per item with `scrub: 1.5`; 13-phase fromTo/tween chain (position, scale, rotate, x/y/z parabola, opacity); `quickTo` for opacity smoothing | 🔒 High |
| 3D Carousel Text Ring | Three.js | Custom `createCylindricalBannerGeometry` bends PlaneGeometry to arc; 10 textured meshes on group with `rotation.y` offset; group rotates in RAF with sine wobble on X; OrthographicCamera | 🔒 High |
| Color Tunnel 3D | Three.js | Fullscreen quad with custom fragment shader (polar coords, ring pattern, palette function, noise, particle glow); uniforms driven by time + Lenis scroll velocity with exponential decay | 🔒 High |
| Reveal Text | GSAP | Split text into word spans with overflow-hidden containers; GSAP `fromTo` with `y: 120% → 0%`, `opacity: 0 → 1`, `stagger: 0.025`, `ease: expo.out`, `duration: 1.4`; ScrollTrigger `toggleActions: play none none none` | Medium |
| Nav Glassmorphism | CSS + JS | Transparent → `backdrop-filter: blur(12px)` + `rgba(255,255,255,0.85)` background after 100px scroll | Low |
| Nav Scroll-Spy Pill | GSAP Flip | Pill element position/size snaps to active nav link bounding rect using GSAP Flip on section change | Medium |
| Brand Marquee | CSS | `@keyframes marquee { translateX(0) → translateX(-50%) }`, `animation: 20s linear infinite`, pause on hover | Low |
| Section Card Stagger | GSAP ScrollTrigger | `opacity 0→1, y 40-60px→0, stagger 0.15s, ease: power3.out`, triggered at 85% viewport bottom | Low |
| Stats Counter | GSAP | `gsap.to` with `snap` on numeric value, counting from 0 over 1.5s on page load | Low |
| CTA Overlay Entrance | GSAP ScrollTrigger | Headline/subtext fade + translateY on section enter | Low |
| Card Hover Lift | CSS | `transition: transform 0.3s ease, box-shadow 0.3s ease`; `translateY(-4px)` + intensified shadow on hover | Low |
| Hero Stats Bar | GSAP | Count-up animation triggered on load | Low |

---

## State & Logic Plan

### Lenis ↔ GSAP ↔ Three.js Bridge (useLenis hook)

Lenis must own the single `requestAnimationFrame` loop. The hook:
1. Creates Lenis instance with `lerp: 0.1`
2. In the RAF callback: calls `lenis.raf()`, then `ScrollTrigger.update()`, then iterates registered Three.js render callbacks
3. Exposes scroll velocity via ref (not state, to avoid React re-renders at 60fps) for the color tunnel shader
4. Provides `addRenderCallback(fn)` / `removeRenderCallback(fn)` for Three.js scenes to register their render loops

### Viewport-Gated Three.js Lifecycle

Three.js scenes (hero carousel, model breakdown ring, CTA tunnel) mount/unmount based on IntersectionObserver thresholds:
- Hero carousel: mount when hero is in viewport, keep mounted (hero is at top)
- Model breakdown: mount at 1.5 viewport distances before, unmount at 1.5x after
- CTA tunnel: mount at 1 viewport distance before, unmount after

Each scene registers its RAF render function via `addRenderCallback` when mounted and unregisters on unmount. Scene setup (renderer, camera, geometry) runs on mount; full cleanup (dispose geometries, materials, textures, renderer) runs on unmount.

### Scroll Orbital Gallery — Variant 2 Fan-Out

ProductShowcase (Variant 2) adds a final animation phase not present in Variant 1: at the end of the scroll range, the remaining visible items transition from their orbital 3D positions into a flat horizontal carousel layout. This requires a second GSAP timeline phase that overrides the exit tweens with `to` animations flattening `rotationY`, `rotationZ`, and `z` to 0 while distributing `xPercent` evenly across the viewport width.

### Font Readiness Gating

The 3D Carousel Text Ring generates banner textures from text. It must wait for `document.fonts.ready` before creating canvases for texture generation. The component exposes a loading state (opacity fade-in) until textures are ready and the scene renders its first frame.

---

## Other Key Decisions

### Raw Three.js over React Three Fiber

The project has three distinct Three.js scenes with minimal shared concerns. Using raw Three.js avoids the R3F reconciler overhead and keeps bundle size smaller. Each scene is encapsulated in a single effect/hook that manages its own renderer, scene, camera, and cleanup.

### DOM-Based Orbital Gallery (not WebGL)

The scroll-driven orbital gallery uses DOM elements (`div.item > div.item__inner > img`) rather than Three.js. This preserves image SEO, alt text accessibility, and avoids managing texture loading for ~20-30 product images per gallery instance. `will-change: transform, opacity` is applied before animation and removed after to prevent persistent compositor layer overhead.
