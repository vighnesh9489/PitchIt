# OutfitOS — Digital Wardrobe & Outfit Planner

> **"Stop wondering what to wear."**

**OutfitOS** is a concept digital wardrobe product landing page built with semantic HTML, modern CSS Grid & Flexbox, and lightweight JavaScript. It pitches a smart closet app that organizes clothes you already own and recommends daily outfits based on weather, occasion, and personal style.

## What It Includes

- **Hero Section:** OutfitOS logo, tagline (*"Stop wondering what to wear."*), **"Build My Wardrobe"** CTA button, and an interactive **Morning Outfit Picker** preview that switches outfits across *Sunny • Casual*, *Rainy • Office*, and *Breezy • Dinner*.
- **Problem Section:** *"A full wardrobe, but nothing to wear?"* highlighting morning decision fatigue, forgotten clothes, and weather mismatches.
- **5 Illustrated Feature Sections:**
  1. **Digital Wardrobe** — Organize shirts, trousers, shoes, and accessories visually.
  2. **AI Outfit Generator** — Pair outfits from clothes you already own.
  3. **Weather-Based Suggestions** — Adapt outfits to heat, rain, and breeze.
  4. **Outfit Calendar** — Plan looks for interviews, trips, and events.
  5. **Style Insights** — Track favorite combinations and most-used items.
- **How It Works:** 3-step flow (*Upload clothes → Generate outfits → Get dressed*).
- **Pricing:** Transparent **Free (`₹0`)** and **Pro (`₹129/month`)** plans.
- **Sample Testimonials:** Fictional early-access user stories clearly labeled as sample reviews.
- **Footer & Modal:** About, Contact, Privacy, and Social links, plus an interactive early-access preview modal.
- **Polish & Responsiveness:** Smooth anchor scrolling, hover lift animations on cards and buttons, mobile hamburger navigation, and zero horizontal overflow on phone screens.

## How to Run It

No build step or dependencies required.

### Option 1: Open directly in a browser
1. Clone or download this repository.
2. Double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari.

### Option 2: Run a local static server
```bash
# Using Node.js
npx serve .

# Or using Python
python -m http.server 8080
```

## Sample Layout & Output

```text
[Hero]
OutfitOS  |  Why OutfitOS  Features  How It Works  Pricing  Reviews  [Get Started]
"Stop wondering what to wear."     |  [Today's Match: 27°C • Sunny]
[Build My Wardrobe] [See How...]   |  Top: Oversized White Linen Shirt
                                   |  Bottom: Relaxed Olive Chinos
                                   |  Footwear: Classic Tan Leather Loafers

[Pricing]
Free (₹0 / forever)                |  Pro (₹129 / month) [Most Popular]
- Digital wardrobe organization    |  - Everything in Free
- Basic outfit combinations        |  - Advanced AI & weather recommendations
                                   |  - Outfit Calendar & Style Insights
```

> **Tip before submitting:** Once deployed, add screenshots from laptop and phone views (e.g., `screenshot.png`) and embed them here with `![OutfitOS Landing Page](screenshot.png)`.

## Project Structure

```text
AscentLabs_PitchIt/
├── index.html    # Semantic landing page & inline SVG illustrations
├── styles.css    # Responsive Grid/Flexbox layout, smooth scrolling, hover animations
├── app.js        # Mobile menu, interactive hero outfit preview, and modal controls
└── README.md     # Product overview, run instructions, and sample output
```

## Deploying to GitHub Pages

1. Push this folder to a public GitHub repository named **`AscentLabs_PitchIt`**.
2. Open **Settings → Pages → Build and deployment**.
3. Choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Test the live URL in a private window and on your phone to check mobile layout and scrolling.
