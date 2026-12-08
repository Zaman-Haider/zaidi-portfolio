import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: a small dot that follows the mouse instantly plus a
 * trailing ring that eases behind it and grows over links, buttons and
 * cards. Monochrome only, mix-blend-difference so it stays visible in
 * both light and dark themes.
 *
 * Desktop only: enables itself only on fine-pointer devices that can
 * hover (a real mouse/trackpad) and when the user has not asked for
 * reduced motion. The native cursor is hidden only while this component
 * is mounted (class on <html>), so a JS failure can never leave the
 * page cursor-less. Touch devices are untouched — including phones in
 * desktop mode, which can report a fine pointer but cannot hover.
 * pointer-events: none, so clicking and text selection are unaffected.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      }
    };

    const onOver = (e) => {
      const target = e.target && e.target.closest
        ? e.target.closest("a, button, [data-cursor]")
        : null;
      if (ringRef.current) {
        ringRef.current.classList.toggle("cursor-hover", Boolean(target));
      }
    };

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
    </>
  );
}
