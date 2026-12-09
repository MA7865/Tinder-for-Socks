# SockMatch 🧦

**The dating app for the 1 in 3 socks that are currently single.**

> A fully functional compatibility engine, aimed at a problem nobody has. The sock pairs it creates cannot legally be worn.

**Track:** Most Useless
**Live demo:** https://tinder-for-socks.vercel.app/
**Source repo:** https://github.com/MA7865/Tinder-for-Socks

## Team

| Name | Role | Email | CMS ID |
|---|---|---|---|
| Maryam Amir | Frontend | mamir.bscs25seecs@seecs.edu.pk | 550843 |
| Romaisa Kashif | Content and Data | rkashif.bscs25seecs@seecs.edu.pk | 552737 |

## What it is

SockMatch is a polished, Tinder-style dating app for lonely single socks. Swipe
through 30 profiles of socks lost to the dryer, the radiator and the back of the
washing machine. Swipe right to like, left to nope. Behind every swipe is a real
weighted compatibility engine that scores foot, color, pattern and age against
your own sock, and each sock has its own pickiness, so it only likes you back if
you clear its bar. A mutual like is a real match. It works every time and
accomplishes nothing.

## Why it's useless (the defense)

- Remove it and nothing of value is lost.
- The matches are between a fictional sock and fictional socks. No pair is ever formed in the real world.
- The compatibility engine is real, but its output affects nothing and informs no decision.
- The premium tier, Sock Gold, costs $0.00 per month and changes nothing.

## Features

- Swipe with mouse, touch, the ✕ / ♥ buttons, or the Left and Right arrow keys
- 30 sock profiles, each with a portrait, bio, dealbreakers and a deeply concerning location
- Weighted compatibility engine (foot 40%, color 25%, pattern 20%, age 15%)
- Per-sock pickiness threshold, so matches are earned, not given
- Live stats bar: swipes, likes, matches and match rate, all calculated from your swipe history
- Also computed in `matchEngine.js`: like rate, swipe accuracy, average compatibility and missed connections (socks that would have liked you back)
- "Your sock" profile badge showing the sock you are compared against
- Sock Gold paywall component ($0.00 per month, changes nothing)

## How to run

Requires Node.js 20.19 or newer.

```bash
cd submissions/sockmatch
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
```

The standalone repo works the same way:

```bash
git clone https://github.com/MA7865/Tinder-for-Socks.git
cd Tinder-for-Socks
npm install
npm run dev
```

## Tech

React + Vite, framer-motion, plain CSS, and static JSON data
(`src/data/socks.json`, `src/data/copy.json`). No backend, no database, no
wearable outcomes.