import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";

/* ── Types ───────────────────────────────────────────────────────────────── */

type HobbyKey = "basketball" | "music" | "video" | "electronics";

/* ── GIF / asset slot positions in the empty areas of the section ────────── */
//  Each slot sits in a corner of the viewport.
//  → Replace the inner content (marked below) with your own GIF or image.

const SLOT_POSITIONS: Record<HobbyKey, string> = {
  basketball: "fixed bottom-10 right-8",
  music: "fixed top-28  right-8",
  video: "fixed bottom-10 left-8",
  electronics: "fixed top-28  left-8",
};

const SLOT_LABELS: Record<HobbyKey, string> = {
  basketball: "Could've gone pro. Chose bugs over basketballs. No regrets.",
  music:
    "I always wanted to play piano… turns out keyboards are more my thing.",
  video: "Premiere Pro and I have a complicated relationship.",
  electronics:
    "I break things apart to see how they work. Sometimes I even put them back together.",
};

/* ── Placeholder animations (swap with a <img src="…" /> or <video> ) ────── */

const MAUVE_FILTER =
  "brightness(0) saturate(100%) invert(62%) sepia(20%) saturate(600%) hue-rotate(240deg)";

function BasketballPlaceholder() {
  return (
    <img src="/gifs/basketball.gif" alt="" style={{ filter: MAUVE_FILTER }} />
  );
}

function MusicPlaceholder() {
  return (
    // ↓ REPLACE WITH CUSTOM ASSET — e.g. <img src="/gifs/piano.gif" alt="" />
    <img src="/gifs/pianist.gif" alt="" style={{ filter: MAUVE_FILTER }} />
  );
}

function VideoPlaceholder() {
  return (
    // ↓ REPLACE WITH CUSTOM ASSET — e.g. <img src="/gifs/timeline.gif" alt="" />
    <img
      src="/gifs/video-editing.gif"
      alt=""
      style={{ filter: MAUVE_FILTER }}
    />
  );
}

function ElectronicsPlaceholder() {
  return (
    // ↓ REPLACE WITH CUSTOM ASSET — e.g. <img src="/gifs/circuit.gif" alt="" />
    <img src="/gifs/circuit.gif" alt="" style={{ filter: MAUVE_FILTER }} />
  );
}

const SLOT_CONTENT: Record<HobbyKey, React.ComponentType> = {
  basketball: BasketballPlaceholder,
  music: MusicPlaceholder,
  video: VideoPlaceholder,
  electronics: ElectronicsPlaceholder,
};

/* ── Floating slot (appears in empty section space) ─────────────────────── */

function HobbySlot({ hobby }: { hobby: HobbyKey | null }) {
  const Asset = hobby ? SLOT_CONTENT[hobby] : null;
  const position = hobby ? SLOT_POSITIONS[hobby] : "";
  const label = hobby ? SLOT_LABELS[hobby] : "";

  return (
    <AnimatePresence>
      {hobby && Asset && (
        <motion.div
          key={hobby}
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`${position} z-50 pointer-events-none hidden lg:block`}
        >
          <div className="p-4" style={{ maxWidth: "200px" }}>
            {/* ↓ Asset slot — swap the component below with an <img> or <video> */}
            <div className="flex justify-center mb-3">
              <Asset />
            </div>
            <p
              className="font-sans text-[11px] leading-relaxed italic"
              style={{ color: "rgba(252,252,252,0.4)" }}
            >
              {label}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Highlighted interest keyword ────────────────────────────────────────── */

function Interest({
  children,
  hobby,
  onHover,
}: {
  children: React.ReactNode;
  hobby: HobbyKey;
  onHover: (h: HobbyKey | null) => void;
}) {
  return (
    <span
      className="inline-flex items-baseline gap-1 px-1.5 py-0.5 rounded-md cursor-default transition-colors duration-200 hover:bg-mauve/10"
      onMouseEnter={() => onHover(hobby)}
      onMouseLeave={() => onHover(null)}
    >
      {/* ADD SOUND HERE */}
      <span className="text-mauve font-medium border-b border-mauve/40">
        {children}
      </span>
    </span>
  );
}

/* ── Animation helpers ───────────────────────────────────────────────────── */

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

function slideUp(delay = 0) {
  return {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const, delay },
    },
  };
}

/* ── Component ───────────────────────────────────────────────────────────── */

export default function About() {
  const [activeHobby, setActiveHobby] = useState<HobbyKey | null>(null);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen flex items-center justify-center snap-section px-6 md:px-20 py-32 relative"
    >
      {/* Subtle top divider */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(155,127,199,0.1), transparent)",
        }}
      />

      <div className="max-w-170 w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label"
        >
          About
        </motion.p>

        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col gap-6"
        >
          <motion.h2
            variants={slideUp(0.05)}
            className="font-display text-[clamp(1.75rem,3.8vw,2.8rem)] font-semibold text-off-white leading-[1.2] tracking-[-0.03em]"
          >
            Hey — I'm Lionel,
            <br />
            a developer who got lost
            <br />
            on the way to something
            <br />
            more sensible.
          </motion.h2>

          <motion.p
            variants={slideUp(0.1)}
            className="font-sans text-base leading-[1.9] text-off-white/60 font-light"
          >
            Most of my days are spent writing code that (mostly) behaves itself.
            Off-screen, you'll find me on a{" "}
            <Interest hobby="basketball" onHover={setActiveHobby}>
              basketball court
            </Interest>{" "}
            convincing myself I still have game, or in front of an anime episode
            I swore I'd finish quickly.{" "}
            <Interest hobby="music" onHover={setActiveHobby}>
              Music
            </Interest>{" "}
            has always been close — I kept telling myself I'd learn piano, but
            it turns out I've been sitting at a keyboard all along.
          </motion.p>

          <motion.p
            variants={slideUp(0.15)}
            className="font-sans text-base leading-[1.9] text-off-white/60 font-light"
          >
            I also pull apart{" "}
            <Interest hobby="electronics" onHover={setActiveHobby}>
              electronics
            </Interest>{" "}
            to see how they work — sometimes they even go back together.{" "}
            <Interest hobby="video" onHover={setActiveHobby}>
              Video editing
            </Interest>{" "}
            is another territory I've claimed for myself, somewhere between
            genuine passion and an ongoing feud with Premiere Pro. And gaming,
            well — at this point that's just personality.
          </motion.p>

          <motion.p
            variants={slideUp(0.2)}
            className="font-sans text-sm leading-[1.9] text-off-white/25 italic"
          >
            I had a wild creative portfolio planned. Three existential crises
            later, here we are.
          </motion.p>
        </motion.div>
      </div>

      {/* Floating GIF slots — appear in empty corners of the viewport */}
      <HobbySlot hobby={activeHobby} />
    </section>
  );
}
