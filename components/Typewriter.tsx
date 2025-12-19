import { useEffect, useState } from "react";

type TypewriterProps = {
  text: string;
  speedMs?: number;
  className?: string;
};

export function Typewriter({
  text,
  speedMs = 65,
  className = "",
}: TypewriterProps) {
  const [visibleChars, setVisibleChars] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">(
    "forward",
  );

  useEffect(() => {
    setVisibleChars(0);
    setDirection("forward");
  }, [text]);

  useEffect(() => {
    if (!text) return;

    const atStart = visibleChars === 0;
    const atEnd = visibleChars === text.length;

    let delay = speedMs;

    if (direction === "forward" && atEnd) {
      delay = 1200;
      const timeoutId = window.setTimeout(() => {
        setDirection("backward");
      }, delay);
      return () => window.clearTimeout(timeoutId);
    }

    if (direction === "backward" && atStart) {
      delay = 700;
      const timeoutId = window.setTimeout(() => {
        setDirection("forward");
      }, delay);
      return () => window.clearTimeout(timeoutId);
    }

    const stepDelay =
      direction === "forward" ? delay : Math.max(40, delay * 0.7);

    const timeoutId = window.setTimeout(() => {
      setVisibleChars((prev) => {
        if (direction === "forward") {
          return Math.min(prev + 1, text.length);
        }
        return Math.max(prev - 1, 0);
      });
    }, stepDelay);

    return () => window.clearTimeout(timeoutId);
  }, [direction, speedMs, text, visibleChars]);

  const displayed = text.slice(0, visibleChars);

  return (
    <span
      aria-label={text}
      aria-live="polite"
      className={`${className} inline-flex items-center`}
    >
      <span className="transition-transform duration-100 will-change-transform">
        {displayed}
      </span>
      <span className="ml-1 inline-block h-[1.1em] w-[2px] animate-pulse bg-orange-400 align-middle" />
    </span>
  );
}



