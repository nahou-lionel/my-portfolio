import { ArrowUpRight, Github, Mail } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

function ContactLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="group relative flex items-center gap-4 px-8 py-4 bg-off-white/5 border border-off-white/10 rounded-full hover:border-mauve transition-all overflow-hidden"
    >
      <div className="absolute inset-0 bg-mauve/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="text-off-white/60 group-hover:text-mauve transition-colors flex">
        {icon}
      </span>
      <span className="text-lg font-light tracking-widest uppercase text-off-white/80 group-hover:text-off-white transition-colors">
        {label}
      </span>
      <ArrowUpRight
        size={16}
        className="text-off-white/20 group-hover:text-mauve group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
      />
    </a>
  );
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="min-h-[70vh] w-full flex flex-col items-center justify-center snap-section px-6 py-32 border-t border-off-white/5"
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <h2 className="font-display text-4xl md:text-6xl mb-12 tracking-tighter">
          Let's build something.
        </h2>

        <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
          <ContactLink
            href="https://github.com/nahou-lionel"
            label="GitHub"
            icon={<Github size={20} />}
          />
          <ContactLink
            href="mailto:nahoulionel@gmail.com"
            label="Email"
            icon={<Mail size={20} />}
          />
        </div>
      </motion.div>
    </section>
  );
}
