import { ChevronDown, ChevronRight, Folder } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FaJava } from "react-icons/fa";
import {
  SiClaude,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiNuxt,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandAdobePremier, TbBrandReactNative } from "react-icons/tb";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillFolder {
  name: string;
  items: SkillItem[];
}

const skillsData: SkillFolder[] = [
  {
    name: "Languages",
    items: [
      {
        name: "JavaScript",
        icon: <SiJavascript className="text-yellow-400" size={14} />,
      },
      {
        name: "TypeScript",
        icon: <SiTypescript className="text-blue-400" size={14} />,
      },
      {
        name: "Python",
        icon: <SiPython className="text-yellow-300" size={14} />,
      },
      { name: "Java", icon: <FaJava className="text-orange-400" size={14} /> },
    ],
  },
  {
    name: "Frontend",
    items: [
      { name: "React", icon: <SiReact className="text-cyan-400" size={14} /> },
      {
        name: "Nuxt 3",
        icon: <SiNuxt className="text-green-400" size={14} />,
      },
      {
        name: "React Native",
        icon: <TbBrandReactNative className="text-cyan-500" size={14} />,
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-sky-400" size={14} />,
      },
    ],
  },
  {
    name: "Backend & Cloud",
    items: [
      {
        name: "Supabase",
        icon: <SiSupabase className="text-emerald-400" size={14} />,
      },
      {
        name: "Docker",
        icon: <SiDocker className="text-blue-400" size={14} />,
      },
      {
        name: "ExpressJs",
        icon: <SiExpress className="text-green-400" size={14} />,
      },
    ],
  },
  {
    name: "AI tools",
    items: [
      {
        name: "Claude",
        icon: <SiClaude className="text-orange-400" size={14} />,
      },
    ],
  },
  {
    name: "Tools & Design",
    items: [
      { name: "Git", icon: <SiGit className="text-orange-500" size={14} /> },
      { name: "GitHub", icon: <SiGithub className="text-white" size={14} /> },
      { name: "Figma", icon: <SiFigma className="text-pink-400" size={14} /> },
      {
        name: "Premiere Pro",
        icon: <TbBrandAdobePremier className="text-purple-500" size={14} />,
      },
    ],
  },
];

export default function Skills() {
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    Languages: true,
    Frontend: true,
  });

  const toggle = (name: string) =>
    setOpenFolders((prev) => ({ ...prev, [name]: !prev[name] }));

  return (
    <section
      id="skills"
      className="min-h-screen w-full flex items-center justify-center snap-section px-6 md:px-20 py-32"
    >
      <div className="w-full max-w-2xl">
        <p className="section-label">Skills</p>

        {/* VS Code window */}
        <div className="bg-[#1e1e1e] border border-white/5 rounded-xl overflow-hidden shadow-2xl">
          {/* Title bar */}
          <div className="bg-[#252526] px-4 py-2.5 flex items-center justify-between border-b border-black/20">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-off-white/30">
              skills
            </span>
            <div className="w-10" />
          </div>

          {/* Explorer body */}
          <div className="p-4 font-mono text-xs">
            <div className="text-[10px] text-off-white/25 uppercase tracking-widest px-2 pb-3">
              Explorer
            </div>

            <div className="space-y-0.5">
              {skillsData.map((folder) => (
                <div key={folder.name}>
                  <div
                    onClick={() => toggle(folder.name)}
                    className="flex items-center gap-1.5 py-1.5 px-2 hover:bg-white/5 cursor-pointer rounded transition-colors group"
                  >
                    {openFolders[folder.name] ? (
                      <ChevronDown
                        size={14}
                        className="text-off-white/40 shrink-0"
                      />
                    ) : (
                      <ChevronRight
                        size={14}
                        className="text-off-white/40 shrink-0"
                      />
                    )}
                    <Folder
                      size={14}
                      className={`shrink-0 transition-colors ${
                        openFolders[folder.name]
                          ? "text-mauve"
                          : "text-mauve/60 group-hover:text-mauve"
                      }`}
                    />
                    <span className="text-off-white/80 group-hover:text-off-white transition-colors">
                      {folder.name}
                    </span>
                  </div>

                  <AnimatePresence>
                    {openFolders[folder.name] && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pl-6 space-y-0.5 border-l border-white/5 ml-4 mt-0.5 pb-0.5">
                          {folder.items.map((skill) => (
                            <motion.div
                              key={skill.name}
                              initial={{ x: -10, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              className="flex items-center gap-2 py-1 px-2 hover:bg-mauve/8 cursor-default rounded transition-colors group/skill"
                            >
                              {skill.icon}
                              <span className="text-off-white/60 group-hover/skill:text-off-white transition-colors">
                                {skill.name}
                              </span>
                              <span className="text-[10px] text-off-white/20 ml-auto opacity-0 group-hover/skill:opacity-100 transition-opacity">
                                .skill
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Terminal prompt */}
            <div className="mt-8 px-2 flex items-center gap-1.5">
              <span className="text-mauve">➔</span>
              <span className="text-off-white/40">
                Searching for core competencies...
              </span>
              <motion.div
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-1.5 h-4 bg-mauve/50 rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
