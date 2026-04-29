import { motion, useScroll, useTransform } from "motion/react";
import ParticleCanvas from "./ParticleCanvas";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 180]);
  const textY = useTransform(scrollY, [0, 700], [0, 90]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden snap-section">
      {/* Particles + ambient glow with parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <ParticleCanvas />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(155,127,199,0.05) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Text content with lighter parallax */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 text-center px-6"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={item}
          className="font-mono text-[11px] tracking-[5px] text-mauve uppercase mb-7"
        >
          Full-stack Developer
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display font-light text-[clamp(3.5rem,9vw,7.5rem)] text-off-white leading-none tracking-[-2px] mb-8"
        >
          Lionel
          <br />
          <span className="italic text-off-white/70">Nahou</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="font-sans text-[clamp(0.9rem,1.8vw,1.1rem)] text-off-white/40 italic font-light tracking-wide"
        >
          I build things. Sometimes they even work.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div variants={item} className="mt-16 flex justify-center">
          <motion.div
            className="w-px h-14 bg-linear-to-b from-mauve to-transparent"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.8 }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
