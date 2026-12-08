import { useState, useCallback, useRef } from "react";
import socks from "../data/socks.json";
import copy from "../data/copy.json";
import { pick, shuffle } from "../utils/random";

const FAKE_MATCH_EVERY = 4; // fake match on likes 3, 7, 11, 15...
const PAYWALL_EVERY = 10; // paywall every 10 swipes
const SWIPE_LOCK_MS = 360; // blocks double swipes, keeps animations clean
const MODAL_DELAY_MS = 300; // lets the card fly away before a modal opens

export function useSwipeGame() {
  const [deck, setDeck] = useState(() => shuffle(socks));
  const [index, setIndex] = useState(0);
  const [likes, setLikes] = useState(0);
  const [nopes, setNopes] = useState(0);
  const [exitDir, setExitDir] = useState("right");
  const [toast, setToast] = useState(null);
  const [fakeMatch, setFakeMatch] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const lastSwipe = useRef(0);

  const isEmpty = index >= deck.length;
  const isBlocked = Boolean(fakeMatch) || showPaywall;

  const showToast = useCallback((text) => {
    setToast({ id: `${Date.now()}-${Math.random()}`, text });
  }, []);
  const clearToast = useCallback(() => setToast(null), []);

  const swipe = useCallback(
    (direction) => {
      if (isEmpty || isBlocked) return;

      const now = performance.now();
      if (now - lastSwipe.current < SWIPE_LOCK_MS) return;
      lastSwipe.current = now;

      navigator.vibrate?.(8);
      setExitDir(direction);

      let triggeredMatch = false;
      if (direction === "right") {
        const nextLikes = likes + 1;
        setLikes(nextLikes);
        triggeredMatch = nextLikes % FAKE_MATCH_EVERY === FAKE_MATCH_EVERY - 1;
        if (triggeredMatch) {
          const failures = copy.matchFailures;
          const failure =
            failures[Math.floor(nextLikes / FAKE_MATCH_EVERY) % failures.length];
          setTimeout(() => setFakeMatch(failure), MODAL_DELAY_MS);
        } else {
          showToast(pick(copy.likeToasts));
        }
      } else {
        setNopes((n) => n + 1);
        showToast(pick(copy.nopeToasts));
      }

      setIndex(index + 1);

      const totalSwipes = likes + nopes + 1;
      if (!triggeredMatch && totalSwipes % PAYWALL_EVERY === 0) {
        setTimeout(() => setShowPaywall(true), MODAL_DELAY_MS);
      }
    },
    [isEmpty, isBlocked, likes, nopes, index, showToast]
  );

  const upgrade = useCallback(() => {
    setShowPaywall(false);
    showToast(copy.paywall.upgradeToast);
  }, [showToast]);

  const restart = useCallback(() => {
    setDeck(shuffle(socks));
    setIndex(0); // stats are intentionally NOT reset
  }, []);

  return {
    deck,
    index,
    isEmpty,
    isBlocked,
    exitDir,
    likes,
    nopes,
    swipes: likes + nopes,
    matches: 0, // ALWAYS 0. This is the joke.
    matchRate: "0.00%",
    toast,
    clearToast,
    fakeMatch,
    dismissFakeMatch: () => setFakeMatch(null),
    showPaywall,
    dismissPaywall: () => setShowPaywall(false),
    upgrade,
    swipe,
    restart,
  };
}