# ARWA CALC 🧮

A realistic, animated scientific calculator built with vanilla HTML, CSS, and JavaScript — featuring a live Three.js particle background that reacts to mouse movement.

---

## Features

- **Scientific functions** — sin, cos, tan, and their inverses (asin, acos, atan), log, ln, √, x²
- **Realistic 3D look** — layered gradients, inset screen shadow, beveled buttons that press down on click
- **Mouse-reactive background** — Three.js floating particles that follow cursor movement
- **Dark / Light mode** — toggle with the 🌙 button; the logo color changes on every switch
- **Hover effects** — number buttons turn blue on hover in light mode; all button types have mode-aware hover colors
- **Ripple animation** — every button press triggers a ripple effect
- **Result animation** — the display glows green and scales up when a result is calculated
- **Expression history** — the previous expression stays visible above the result

---

## Project Structure

```
arwa-calc/
├── index.html   # Markup and layout
├── style.css    # All styles (dark/light modes, buttons, animations)
├── script.js    # Calculator logic, Three.js background, mode toggle
└── README.md
```

---

## How to Run

1. Download or clone the project folder.
2. Open `index.html` in any modern browser.
3. An internet connection is required on first load to fetch **Three.js** from CDN.

To run fully offline, download `three.min.js` from [cdnjs](https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js), place it in the project folder, and update the script tag in `index.html`:

```html
<!-- replace this -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

<!-- with this -->
<script src="three.min.js"></script>
```

---

## Supported Operations

| Category | Buttons |
|---|---|
| Basic arithmetic | `+` `−` `×` `÷` |
| Parentheses | `(` `)` |
| Power | `x²` |
| Trigonometry | `sin` `cos` `tan` `sin⁻¹` `cos⁻¹` `tan⁻¹` |
| Logarithms | `log` (base 10) `ln` (natural) |
| Root | `√` |
| Utility | `AC` (clear all) `DE` (delete last) |

> Trig functions use **degrees**, not radians.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure and layout |
| CSS3 | Styling, dark/light modes, hover effects, animations |
| Vanilla JavaScript | Calculator logic, DOM generation, mode switching |
| Three.js r128 | Animated 3D particle background |

---

## Browser Support

Works in all modern browsers that support ES6 and WebGL (Chrome, Firefox, Edge, Safari).

---

## Author

Made by **Arwa**
