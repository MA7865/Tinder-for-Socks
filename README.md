# SockMatch 🧦

**The dating app for the 1 in 3 socks that are currently single.**

> A fully functional compatibility engine with real precision and recall metrics, solving a problem nobody has. The sock pairs it creates cannot legally be worn.

**Live demo:** [TODO: PASTE LIVE VERCEL URL HERE](TODO)
**Track:** Most Useless
**Team:** Maryam Amit (Frontend) and Romaisa Kashif (Content and Data)

## What it is

SockMatch is a fully functional, polished, Tinder-style dating app for lonely single socks. Swipe through 30 heartfelt profiles of socks lost to the dryer, the radiator and the back of the washing machine. Swipe right to like, left to nope, and watch our proprietary algorithm deliver a guaranteed 0% match rate. Every "It's a Match!" turns out to be a glove, a mitten or the wrong sock entirely. The stats bar proudly reports zero matches at all times, and the premium tier, Sock Gold, costs $0.00 per month and changes nothing. It works perfectly and serves no purpose whatsoever.

## Features

- Swipe with mouse, touch, the ✕ / ♥ buttons, or the Left and Right arrow keys
- 30 sock profiles, each with its own portrait, bio, dealbreakers and deeply concerning location
- Fake match screen, complete with confetti and disappointment
- Live stats bar: Matches always 0, match rate always 0.00% (industry-leading)
- Sock Gold paywall every 10 swipes ($0.00 per month)
- Restart the deck any time (your stats are too proud to reset)

## How to run

Requires Node.js 18 or newer.

```bash
git clone [TODO: REPO URL]
cd Tinder-for-Socks
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build and deploy:

```bash
npm run build
npx vercel --prod
```

## Tech

React + Vite, plain CSS, static JSON data (`src/data/socks.json`, `src/data/copy.json`). No backend, no database, no matches.
