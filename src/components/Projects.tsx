import { ExternalLink, Github } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projects, type Project } from "../data/projects";

/* ── Preview : image ou vidéo en boucle ──────────────────────────────────── */

function PreviewMedia({ project }: { project: Project }) {
  const base = "absolute inset-0 w-full h-full object-cover transition-all duration-700 grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100";

  if (project.previewVideo) {
    return (
      <video
        key={project.previewVideo}
        src={project.previewVideo}
        autoPlay
        loop
        muted
        playsInline
        className={base}
      />
    );
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      className={base}
    />
  );
}

/* ── Floating card — dimensions et animation identiques au fichier de référence ── */

function FloatingCard({ project }: { project: Project }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.title}
        initial={{ opacity: 0, x: -20, rotateY: -10 }}
        animate={{
          opacity: 1,
          x: 0,
          rotateY: 0,
          y: [0, -10, 0],
          rotate: [0, 1, 0],
        }}
        exit={{ opacity: 0, x: 20, rotateY: 10 }}
        transition={{
          opacity: { duration: 0.4 },
          x: { duration: 0.4 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-full max-w-md aspect-4/5 bg-mauve/5 backdrop-blur-md border border-mauve/20 rounded-2xl overflow-hidden shadow-2xl shadow-mauve/10 relative p-6 flex flex-col group"
      >
        {/* Overlay — pointer-events-none pour ne pas bloquer les clics */}
        <div className="absolute inset-0 bg-mauve opacity-0 group-hover:opacity-[0.02] transition-opacity pointer-events-none" />

        {/* Preview */}
        <div className="flex-2 min-h-0 w-full relative rounded-xl overflow-hidden mb-4 bg-charcoal/50 border border-off-white/5">
          <PreviewMedia project={project} />
        </div>

        {/* Titre */}
        <h3 className="font-display text-lg font-semibold text-off-white tracking-tight mb-1">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[12px] text-off-white/45 font-light leading-relaxed mb-3 line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-mauve/10 border border-mauve/30 rounded-full text-[10px] uppercase tracking-widest text-mauve"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Boutons CTA */}
        <div className="flex gap-4 mt-auto relative z-10">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-3 bg-off-white/5 border border-off-white/10 hover:border-mauve/50 hover:bg-mauve/5 rounded-lg flex items-center justify-center gap-2 transition-all text-xs uppercase tracking-widest"
          >
            <Github size={14} /> GitHub
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-3 bg-mauve/10 border border-mauve/30 hover:border-mauve hover:bg-mauve/20 rounded-lg flex items-center justify-center gap-2 transition-all text-xs uppercase tracking-widest text-mauve"
            >
              <ExternalLink size={14} /> Live
            </a>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Section ──────────────────────────────────────────────────────────────── */

export default function Projects() {
  const [hovered, setHovered] = useState<Project>(projects[0]);

  return (
    <section
      id="projects"
      className="min-h-screen w-full flex flex-col md:flex-row relative px-6 md:px-20 py-32 gap-12 snap-section"
    >
      {/* Gauche — carte sticky (copié du fichier de référence) */}
      <div className="flex-1 self-start sticky top-32 h-125 hidden md:flex items-center justify-center">
        <FloatingCard project={hovered} />
      </div>

      {/* Droite — liste scrollable */}
      <div className="flex-1">
        <div className="mb-12">
          <h2 className="font-display text-5xl md:text-6xl mb-4 tracking-tighter">
            Projects
          </h2>
          <div className="h-px w-24 bg-mauve/50" />
        </div>

        <div className="space-y-2">
          {projects.map((project) => {
            const isActive = hovered.title === project.title;
            return (
              <motion.div
                key={project.title}
                onMouseEnter={() => setHovered(project)}
                onClick={() => setHovered(project)}
                className="py-8 border-b border-off-white/5 cursor-pointer group"
              >
                <h3
                  className={`text-3xl md:text-4xl font-display transition-colors duration-300 ${
                    isActive
                      ? "text-mauve"
                      : "text-off-white/40 group-hover:text-off-white/80"
                  }`}
                >
                  {project.title}
                </h3>

                {/* Description — apparaît au hover avec animation */}
                <motion.p
                  animate={
                    isActive
                      ? { opacity: 1, height: "auto", marginTop: "0.5rem" }
                      : { opacity: 0, height: 0, marginTop: 0 }
                  }
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm text-off-white/40 max-w-sm line-clamp-2 capitalize tracking-wide font-light overflow-hidden"
                >
                  {project.description}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
