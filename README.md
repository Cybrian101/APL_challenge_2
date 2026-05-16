# ApexGrid – Beyond the Grid

**⚡️ This README is specifically for mobile**

A sleek, futuristic racing command interface built with vanilla HTML, CSS, and JavaScript. It features a glass‑morphism UI, smooth animations, and full touch‑friendly scrolling.

## 🚀 Quick Start

1. **Install dependencies**
```bash
npm install
```
2. **Run the development server**
```bash
npm run dev
```
   This starts Vite on `http://localhost:5173/`.

3. Open the URL on a **mobile device** or resize your desktop browser to a narrow viewport to experience the touch‑optimized layout.

## 📱 Mobile‑First Features

- **Touch scrolling** – `-webkit-overflow-scrolling: touch;` is applied to the main container.
- **Overflow‑hidden removed** from the `<body>` to allow native vertical swiping.
- Responsive navigation bar at the bottom, large tap targets, and hover‑fallback styles.

## 🛠️ Development

- **Hot Module Replacement** via Vite – changes to HTML, CSS, or JS update instantly.
- Edit files in the `src/` folder:
  - `style.css` – design system and component styles.
  - `pages/*.js` – page renderers (`live`, `paddock`, `garage`, `pitwall`, `chips`).
  - `router.js` – client‑side navigation logic.

## 📦 Build for Production

```bash
npm run build
```

The production bundle will be output to the `dist/` directory, ready to be served by any static file server.

## 🎨 Design System

- **Colors** – primary (`#ffb4aa`), secondary (`#00eefc`), background (`#131314`).
- **Typography** – Sora, Hanken Grotesk, JetBrains Mono.
- **Components** – glass panels, holographic cards, toast notifications, loading screen.

## 🤝 Contributing

Feel free to fork the repo, open issues, or submit pull requests. Keep the mobile‑first experience in mind when adding new UI elements.

---

*Enjoy the race!*
