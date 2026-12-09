import { motion, useReducedMotion } from 'motion/react';
import { techCategories, type ProficiencyLevel } from '../data/portfolioData';

const proficiencyStyles: Record<ProficiencyLevel, string> = {
  Master: 'border-violet-400/50 bg-violet-500/20 text-violet-200',
  Proficient: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
  'Working Knowledge': 'border-teal-400/35 bg-teal-500/15 text-teal-200',
  Familiar: 'border-slate-500/40 bg-slate-700/35 text-slate-300',
};

export function TechStack() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      aria-labelledby="tech-stack-title"
      className="px-6 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-2 font-mono text-[12px] font-semibold tracking-[.18em] text-violet-300">TECH STACK</p>
          <h1
            id="tech-stack-title"
            className="mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
          >
            Skills &amp; Technologies
          </h1>
          <p className="text-lg text-slate-300">
            Languages, AI/ML frameworks, and infrastructure I build with
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.08 }}
              viewport={{ once: true }}
              className="rounded-xl border border-[#30334c] bg-[#111525]/85 p-6 backdrop-blur-sm transition-colors hover:border-purple-400/50"
            >
              <h2 className="mb-6 text-center text-xl font-bold text-white">{category.category}</h2>

              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#262b42] bg-[#0b0e1a]/80 px-4 py-3 transition-colors hover:border-violet-400/40"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium text-white">
                      <span aria-hidden="true" className="text-lg">
                        {skill.emoji}
                      </span>
                      <span>{skill.name}</span>
                    </span>
                    <span
                      className={`rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${proficiencyStyles[skill.proficiency]}`}
                    >
                      {skill.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
