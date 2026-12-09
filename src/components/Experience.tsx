import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, GraduationCap, TrendingUp } from 'lucide-react';
import { experiences, profileData } from '../data/portfolioData';

const experienceIcons = {
  work: Briefcase,
  leadership: TrendingUp,
  education: GraduationCap,
} as const;

export function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="experience-title" className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2
            id="experience-title"
            className="mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
          >
            Experience &amp; Education
          </h2>
          <p className="text-lg text-slate-300">
            Production software engineering, applied AI, and neurotech leadership
          </p>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-2 h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 sm:left-1/2"
          />

          {experiences.map((item, index) => {
            const Icon = experienceIcons[item.kind];
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: index * 0.12 }}
                viewport={{ once: true }}
                className={`relative mb-12 flex items-center ${isEven ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-2 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[#080a13] bg-blue-400 sm:left-1/2"
                />

                <div className={`ml-8 w-full sm:w-[46%] ${isEven ? 'sm:mr-auto sm:ml-0' : 'sm:ml-auto'}`}>
                  <article className="rounded-xl border border-[#30334c] bg-[#111525]/90 p-6 backdrop-blur-sm transition-colors hover:border-blue-400/50">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="rounded-full bg-blue-500/20 p-2">
                        <Icon className="h-5 w-5 text-blue-300" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{item.role}</h3>
                        <p className="text-sm text-blue-300">
                          {item.organization} · {item.location}
                        </p>
                      </div>
                    </div>

                    <p className="mb-3 font-mono text-xs text-purple-300">{item.period}</p>
                    <p className="mb-3 text-sm leading-relaxed text-slate-300">{item.description}</p>

                    {item.highlights.length > 0 && (
                      <ul className="mb-4 space-y-1.5 text-sm text-slate-300/90">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet-400" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 text-xs text-purple-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#30334c] bg-[#111525]/90 p-6">
            <h3 className="mb-3 text-lg font-bold text-white">Relevant Coursework</h3>
            <ul className="flex flex-wrap gap-2">
              {profileData.education.coursework.map((course) => (
                <li
                  key={course}
                  className="cursor-default rounded-full border border-[#343a56] bg-[#1b2036] px-3 py-1 text-xs text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-500/25 hover:text-white hover:shadow-[0_0_12px_rgba(167,139,250,0.35)]"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#30334c] bg-[#111525]/90 p-6">
            <h3 className="mb-3 text-lg font-bold text-white">Certifications &amp; Honors</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {profileData.education.certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#30334c] bg-[#111525]/90 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-white">
              Organizations ({profileData.education.organizations.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {profileData.education.campusActivities.map((activity) => (
                <span
                  key={activity}
                  className="rounded-full border border-red-400/35 bg-red-500/15 px-3 py-0.5 text-xs font-medium text-red-200"
                >
                  🏀 {activity}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {profileData.education.organizations.map((org) => (
              <article
                key={org.id}
                className="rounded-lg border border-[#2a2f47] bg-[#0c1020] p-4 transition-colors hover:border-violet-400/40"
              >
                <h4 className="text-base font-bold text-white">{org.name}</h4>
                <p className="mt-1 text-sm font-medium text-violet-200">
                  {org.role} · {org.period}
                </p>
                <p className="mt-1 text-xs text-slate-400">{org.association}</p>
                {org.description && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{org.description}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
