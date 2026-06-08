# 🎡 Sprint Roulette

Spin the wheel to **name your next sprint** — or pick literally anything at random. Choose a themed **deck** and let chance decide.

🌐 **Live:** https://llinxfood.github.io/sprint-roulette/

## ✨ Features

- 🎡 Animated wheel that picks one option at random
- 🃏 **10 themed decks** with a selector: Music Bands, Car Brands, '90s Toys, World Capitals, Movies, Books, Retro Games, Greek Myth, Constellations, Volcanoes
- 🎊 Confetti, **recent picks** history, and "spin again"
- 🔗 Share: copy the picked name, copy the link, share on LinkedIn / WhatsApp
- 📱 Responsive, modern dark UI

## 🛠️ Tech

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) + [Tailwind CSS](https://tailwindcss.com/)
- Published on **GitHub Pages** (compiled files served from the repo root)

## 🚀 Development

Source lives in `app/`:

```bash
cd app
npm install
npm run dev      # dev server
npm run build    # outputs app/dist/
```

To publish, copy `app/dist/` (`index.html` + `assets/`) to the repo root and push to `main`.

## 🃏 Adding decks

Edit [`app/src/data.js`](app/src/data.js): add an object with `id`, `label`, `icon` and an `items` array. It shows up in the selector automatically.

---

Built with ⚡ to make sprint plannings a little more fun.
