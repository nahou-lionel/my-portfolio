import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const TYPEWRITER_TEXT = "an AI that writes better commit messages than me.";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const interval = setInterval(() => {
      setTyped(TYPEWRITER_TEXT.slice(0, ++i));
      if (i >= TYPEWRITER_TEXT.length) clearInterval(interval);
    }, 38);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <footer
      ref={ref}
      className="w-full py-16 px-6 border-t border-off-white/5 text-center"
    >
      <p className="font-sans text-[13px] text-off-white/25 font-light leading-[1.7]">
        Built with React, Framer Motion, and{" "}
        <span className="text-mauve/50 italic">
          {typed}
          {/* Blinking cursor */}
          <span
            aria-hidden="true"
            className="inline-block border-r border-mauve ml-px"
            style={{
              animation: "blink 1s step-end infinite",
              height: "0.85em",
              verticalAlign: "text-bottom",
            }}
          />
        </span>
      </p>
      <p className="font-mono text-[10px] text-off-white/10 mt-5 tracking-[2px]">
        © {new Date().getFullYear()} Lionel Nahou
      </p>
    </footer>
  );
}
