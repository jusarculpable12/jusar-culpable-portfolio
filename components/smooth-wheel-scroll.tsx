"use client";

import { useEffect } from "react";

/** A small desktop wheel enhancement; native scrolling remains the fallback. */
export function SmoothWheelScroll() {
  useEffect(() => {
    const desktop = window.matchMedia("(pointer: fine) and (hover: hover)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let target = window.scrollY;
    let frame = 0;
    let lastTime = 0;
    let lastPosition = window.scrollY;

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      target = window.scrollY;
      lastPosition = target;
    };

    const animate = (time: number) => {
      // If another input (anchor, scrollbar, keyboard) moved the page, let it take over.
      if (Math.abs(window.scrollY - lastPosition) > 4) {
        stop();
        return;
      }

      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      const next = window.scrollY + (target - window.scrollY) * (1 - Math.exp(-elapsed / 105));

      if (Math.abs(target - next) < 0.5) {
        window.scrollTo({ top: target, behavior: "instant" });
        stop();
        return;
      }

      window.scrollTo({ top: next, behavior: "instant" });
      lastPosition = window.scrollY;
      frame = requestAnimationFrame(animate);
    };

    const onWheel = (event: WheelEvent) => {
      if (!desktop.matches || !motion.matches || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const element = event.target instanceof Element ? event.target : null;
      if (element?.closest('[data-native-scroll], [role="dialog"], dialog, input, textarea, select, [contenteditable="true"]')) return;

      // Trackpads already have native inertia; small pixel deltas are left untouched.
      if (event.deltaMode === 0 && Math.abs(event.deltaY) < 32) return;

      // Let independently scrolling panels keep their native scroll behaviour.
      for (let parent = element; parent && parent !== document.body; parent = parent.parentElement) {
        const overflow = getComputedStyle(parent).overflowY;
        if ((overflow === "auto" || overflow === "scroll") && parent.scrollHeight > parent.clientHeight + 1) return;
      }

      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!max || (event.deltaY < 0 && window.scrollY <= 0 && !frame) || (event.deltaY > 0 && window.scrollY >= max && !frame)) return;

      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      target = Math.max(0, Math.min(max, (frame ? target : window.scrollY) + delta));
      event.preventDefault();
      if (!frame) {
        lastPosition = window.scrollY;
        frame = requestAnimationFrame(animate);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) stop();
    };
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a")) stop();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", stop);
    window.addEventListener("click", onClick, true);
    motion.addEventListener("change", stop);
    desktop.addEventListener("change", stop);

    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("click", onClick, true);
      motion.removeEventListener("change", stop);
      desktop.removeEventListener("change", stop);
    };
  }, []);

  return null;
}
