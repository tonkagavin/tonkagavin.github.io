import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Brain, Code, Terminal } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export function About() {
  const [imageFailed, setImageFailed] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="about-title" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 font-mono text-[12px] font-semibold tracking-[.18em] text-violet-300">02 / ABOUT</p>
          <h2
            id="about-title"
            className="mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
          >
            About Me
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="relative mx-auto w-full max-w-80">
              <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-full border-2 border-blue-400/30 bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-4">
                {imageFailed ? (
                  <span className="text-5xl font-bold text-violet-200" aria-label={profileData.fullName}>
                    {profileData.initials}
                  </span>
                ) : (
                  <img
                    src={profileData.profileImageSrc}
                    alt={`${profileData.fullName} portrait`}
                    className="h-full w-full rounded-full object-cover object-top"
                    onError={() => setImageFailed(true)}
                  />
                )}
              </div>
              <motion.div
                animate={reducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-blue-400/25"
              />
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white">{profileData.aboutLead}</h3>

            {profileData.aboutParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-slate-300">
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-4 text-slate-300">
              <div className="flex items-center gap-2">
                <Code className="text-blue-400" size={20} aria-hidden="true" />
                <span>{profileData.traits[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="text-purple-400" size={20} aria-hidden="true" />
                <span>{profileData.traits[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Brain className="text-pink-400" size={20} aria-hidden="true" />
                <span>{profileData.traits[2]}</span>
              </div>
            </div>

            <div className="rounded-lg border border-blue-400/25 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6">
              <p className="italic text-blue-200">{profileData.quote}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
