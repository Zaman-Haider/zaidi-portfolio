import { useEffect, useRef, useState } from "react";

/**
 * Scroll-reveal wrapper.
 * Slides/fades content in when it enters the viewport via IntersectionObserver.
 * No new dependency. If IntersectionObserver is unavailable the content
 * shows immediately. Content is only hidden after JS/React has mounted,
 * so a JS failure can never hide the page.
 *
 * variant: "up" (default, slide up), "left" (slide in from left), "fade"
 * delay: stagger delay in ms
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const variantClass =
    variant === "left"
      ? "reveal-left"
      : variant === "fade"
        ? "reveal-fade"
        : "reveal-up";

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${variantClass} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
