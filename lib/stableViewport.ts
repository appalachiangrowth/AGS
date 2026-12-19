"use client";

/**
 * Viewport size that ignores the mobile browser's address bar sliding in and out.
 * On phones that bar changes window.innerHeight (and fires "resize") many times while you
 * scroll; re-fitting a scene on each of those makes it jump. Here the height is only re-read
 * when the width changes (rotation, window resize), so scroll-driven scenes stay steady.
 */
let cachedW = 0;
let cachedH = 0;

export function stableViewport() {
  const w = document.documentElement.clientWidth;
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (!touch || w !== cachedW || !cachedH) {
    cachedW = w;
    cachedH = window.innerHeight;
  }
  return { w, h: cachedH };
}

/** Calls `cb` on real viewport changes only (not address-bar height changes on phones). Returns cleanup. */
export function onStableResize(cb: () => void) {
  let lastW = document.documentElement.clientWidth;
  let lastH = window.innerHeight;
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const handler = () => {
    const w = document.documentElement.clientWidth;
    const h = window.innerHeight;
    if (touch && w === lastW) return; // height-only change on a phone = address bar
    if (w === lastW && h === lastH) return;
    lastW = w;
    lastH = h;
    cb();
  };
  window.addEventListener("resize", handler);
  window.addEventListener("orientationchange", cb);
  return () => {
    window.removeEventListener("resize", handler);
    window.removeEventListener("orientationchange", cb);
  };
}
