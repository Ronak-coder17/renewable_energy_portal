# 🌿 GreenVolt — Renewable Energy Awareness Portal

A modern, fully responsive web portal built with HTML5, CSS3, and Vanilla JavaScript.

---

## 📁 Project Structure

```
greenvolt/
├── index.html              ← Main HTML file (open this in browser)
│
├── css/
│   ├── variables.css       ← CSS custom properties (colors, spacing)
│   ├── base.css            ← Reset, typography, layout utilities, buttons
│   ├── navbar.css          ← Navigation bar styles
│   ├── hero.css            ← Hero section + counters strip
│   ├── cards.css           ← Energy, scheme & story cards
│   ├── sections.css        ← Section background overrides
│   ├── calculator.css      ← Cost-benefit calculator layout
│   ├── contact.css         ← Contact form & info column
│   ├── footer.css          ← Footer grid & social buttons
│   ├── animations.css      ← Keyframes & scroll-reveal classes
│   └── responsive.css      ← Breakpoints for tablet & mobile
│
└── js/
    ├── darkmode.js         ← Dark/light toggle + localStorage
    ├── navbar.js           ← Burger menu + active link tracking
    ├── animations.js       ← IntersectionObserver + counter animation
    ├── calculator.js       ← Cost-benefit calculation logic
    ├── charts.js           ← Chart.js: savings bar + energy mix doughnut
    └── contact.js          ← Form validation + submit handler
```

---

## 🚀 How to Open

### Option 1 — Direct open (quickest)
Right-click `index.html` → **Open With** → your browser.

### Option 2 — VS Code Live Server (recommended)
1. Open the `greenvolt/` folder in VS Code
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **Open with Live Server**
4. Your browser opens at `http://127.0.0.1:5500`

---

## ✨ Features

| Feature | File |
|---|---|
| 🌙 Dark mode toggle | `js/darkmode.js` |
| 📱 Responsive hamburger menu | `js/navbar.js` |
| 🔢 Animated counters on scroll | `js/animations.js` |
| 💰 Cost-benefit calculator | `js/calculator.js` |
| 📊 Chart.js bar + doughnut | `js/charts.js` |
| ✅ Contact form validation | `js/contact.js` |
| 🎨 CSS scroll animations | `css/animations.css` |

---

## 📌 Sections

1. **Home** — Hero with animated SVG sun, stats counters, CTA buttons
2. **Counters Strip** — 4 animated metrics (CO₂, solar GW, wind GW, households)
3. **Energy Types** — Solar, Wind, Biogas cards with SVG illustrations & pros/cons
4. **Calculator** — 7-field calculator: payback, annual savings, 25-yr profit, CO₂
5. **Govt. Schemes** — 6 India schemes (PM Surya Ghar, KUSUM, NBP, PLI, GEC, Hybrid)
6. **Success Stories** — 3 illustrated story cards
7. **Contact** — Validated form + energy mix doughnut chart

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, gradients, animations
- **Vanilla JavaScript** — No frameworks
- **Chart.js 4.4.1** — CDN (requires internet for first load)
- **Google Fonts** — Syne + DM Sans (requires internet)

---

*Built for CSE320 — LPU Software Engineering Project*
