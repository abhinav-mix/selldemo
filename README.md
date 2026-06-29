# IRONDOSE NUTRITION – Premium Gym Supplement Store

A high-energy, ultra-modern e-commerce and catalog website for a gym protein & supplement shop. Built with pure HTML, CSS (Vanilla), and JavaScript — zero dependencies, Netlify-ready.

## 🚀 Live Features

| Section | Details |
|---|---|
| **Hero** | Full-screen parallax, animated particles, bold CTA, trust badges |
| **Stats Strip** | Animated counters (5000+ customers, 150+ products, etc.) |
| **Category Filters** | Whey Protein, Mass Gainers, Pre-Workouts, BCAA/Amino, Vitamins |
| **Product Catalog** | 8 premium product cards with filter, search, and sort |
| **Supplement Quiz** | 3-step interactive guide → personalized product recommendation |
| **Brand Carousel** | Infinite scroll ticker with top supplement brands |
| **Testimonials** | Auto-sliding testimonial carousel with touch/swipe support |
| **Why Us** | 4 feature highlight cards with hover animations |
| **CTA Banner** | Direct WhatsApp order CTA |
| **Footer** | Full links, socials, disclaimer, contact |
| **Quick View Modal** | Product details popup on card click |
| **Float WhatsApp** | Persistent floating WhatsApp chat button |

## 🎨 Design System

- **Theme**: Premium Light (`#f8fafc`) with **Golden Yellow** (`#eab308`) accents
- **Typography**: Barlow Condensed (hero/display) + Oswald (headings) + Inter (body)
- **Animations**: Scroll-reveal, counter animation, particle system, micro-interactions
- **Responsive**: Mobile-first, works on all screen sizes

## 📁 Project Structure

```
gypro/
├── index.html              # Main HTML (single file, fully semantic)
├── _redirects              # Netlify redirect rules
├── netlify.toml            # Netlify build & header config
├── README.md               # This file
└── assets/
    ├── css/
    │   └── style.css       # Complete stylesheet (~900 lines)
    ├── js/
    │   └── main.js         # All interactivity (~450 lines)
    └── images/
        ├── hero_bg.png
        ├── product_whey.png
        ├── product_massgainer.png
        ├── product_preworkout.png
        ├── product_bcaa.png
        ├── product_creatine.png
        ├── product_vitamins.png
        └── testimonial_bg.png
```

## 🌐 Deploy to Netlify

### Option 1: Netlify Drag & Drop
1. Go to [app.netlify.com](https://app.netlify.com)
2. Drag the entire `gypro/` folder to the deploy area

### Option 2: GitHub + Netlify CI/CD
1. Push this repo to GitHub
2. In Netlify: **New site → Import from GitHub → Select repo**
3. Build settings:
   - **Build command**: *(leave empty)*
   - **Publish directory**: `.`
4. Click **Deploy site** ✅

## ✏️ Customization Guide

### Update WhatsApp Number
Replace all instances of `919999999999` with your actual number (include country code, no `+`):
```bash
# Find all WhatsApp links in the project
grep -r "wa.me/91" .
```

### Add More Products
Copy any `.product-card` block in `index.html` and update:
- `data-category` → one of: `whey`, `mass`, `preworkout`, `bcaa`, `vitamins`
- `data-price` → numeric price for sorting
- `data-discount` → numeric discount % for sort
- Product name, brand, pricing, WhatsApp message

### Change Brand Colors
Edit `:root` variables in `assets/css/style.css`:
```css
--clr-lime:    #eab308;  /* Main accent – change to your brand color */
--clr-orange:  #ff6b00;  /* Secondary accent */
```

## ⚡ Performance Notes
- All images lazy-loaded (`loading="lazy"`)
- Google Fonts loaded via preconnect
- CSS uses `backdrop-filter` with GPU acceleration
- Debounced scroll/input handlers
- IntersectionObserver for scroll animations (no scroll event overhead)
- Assets cached for 1 year on Netlify (via `netlify.toml`)

## 📋 Browser Support
Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

---
Built with 💪 by IRONDOSE Team
