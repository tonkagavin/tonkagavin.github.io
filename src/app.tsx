import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ArrowUpRight, Download, FileText, Terminal } from 'lucide-react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { NeuralBackground } from './components/NeuralBackground';
import { ProjectGateway, Projects } from './components/Projects';
import { ScrollToTop } from './components/ScrollToTop';
import { TechStack } from './components/TechStack';
import { profileData, projectGroups, resumeFiles } from './data/portfolioData';
import { playWolfHowl } from './utils/playWolfHowl';

const pages = [
  { value: 'home', label: 'Home' },
  { value: 'school', label: 'School Projects' },
  { value: 'personal', label: 'Personal Projects' },
  { value: 'resume', label: 'Résumé' },
] as const;

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300';

export default function App() {
  const [page, setPage] = useState<string>('home');
  const [visit, setVisit] = useState(0);
  const [showRedWipe, setShowRedWipe] = useState(false);

  function openPage(next: string) {
    if (page === next) return;
    if (next === 'school') {
      playWolfHowl();
      setShowRedWipe(true);
      window.setTimeout(() => setShowRedWipe(false), 650);
    }
    setPage(next);
    setVisit((value) => value + 1);
    window.scrollTo?.({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  function jumpToTab(next: string) {
    openPage(next);
    requestAnimationFrame(() =>
      document.querySelector<HTMLButtonElement>(`[data-page="${next}"]`)?.focus({ preventScroll: true })
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="dark relative min-h-screen overflow-x-clip bg-[#080a13] text-slate-100">
        <AnimatePresence>
          {showRedWipe && (
            <motion.div
              aria-hidden="true"
              data-testid="school-red-wipe"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none fixed inset-0 z-50 bg-gradient-to-r from-[#8f0000]/95 via-[#cc0000] to-[#8f0000]/95"
            />
          )}
        </AnimatePresence>
        <NeuralBackground />
        <ScrollToTop />
        <Tabs.Root value={page} onValueChange={openPage} activationMode="manual" className="relative z-10">
          <header className="border-b border-[#202235] bg-[#090b15]/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 px-5 sm:px-8 lg:px-10">
              <button
                type="button"
                onClick={() => jumpToTab('home')}
                className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-md text-[15px] font-bold text-white ${focusRing}`}
              >
                <span className="grid size-9 place-items-center rounded-lg border border-violet-400/35 bg-violet-500/15 text-violet-300">
                  <Terminal size={19} aria-hidden="true" />
                </span>
                {profileData.fullName}
              </button>

              <Tabs.List
                aria-label="Portfolio navigation"
                className="order-last flex w-full flex-wrap items-stretch justify-between gap-1 md:order-none md:w-auto md:gap-3 lg:gap-6"
              >
                {pages.map(({ value, label }) => (
                  <Tabs.Trigger
                    key={value}
                    value={value}
                    data-page={value}
                    className={`relative min-h-[48px] cursor-pointer rounded-sm px-1 text-[14px] leading-tight font-medium text-slate-300 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full hover:text-white data-[state=active]:text-violet-200 data-[state=active]:after:bg-violet-400 md:min-h-[68px] md:px-2 ${focusRing}`}
                  >
                    {label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              <a
                href={`mailto:${profileData.email}`}
                className={`flex min-h-[44px] items-center gap-1.5 rounded-md text-[14px] font-medium text-slate-300 hover:text-white ${focusRing}`}
              >
                Contact <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </header>

          <main>
            <Tabs.Content value="home" className={`rounded-sm ${focusRing}`}>
              <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
                <Hero
                  onProjects={() => {
                    const target = document.getElementById('projects');
                    target?.focus({ preventScroll: true });
                    target?.scrollIntoView?.({ behavior: 'instant' as ScrollBehavior });
                  }}
                  onResume={() => jumpToTab('resume')}
                />

                <section
                  id="projects"
                  tabIndex={-1}
                  aria-labelledby="projects-title"
                  className={`scroll-mt-6 rounded-md border-t border-[#242638] pt-8 pb-10 sm:pt-9 ${focusRing}`}
                >
                  <div className="mb-6">
                    <p className="mb-2 font-mono text-[12px] font-semibold tracking-[.18em] text-violet-300">
                      /PROJECTS
                    </p>
                    <h2 id="projects-title" className="text-3xl font-bold tracking-tight text-white sm:text-[42px]">
                      Selected work<span className="text-violet-400"></span>
                    </h2>
                    <p className="mt-2 text-[15px] text-slate-300">
                      From NC State research and hackathon winners to independent AI software.
                    </p>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    {projectGroups.map(({ id }) => (
                      <ProjectGateway key={id} group={id} onOpen={() => jumpToTab(id)} />
                    ))}
                  </div>
                </section>
              </div>
              <About />
              <Contact />
            </Tabs.Content>

            {projectGroups.map(({ id }) => (
              <Tabs.Content key={id} value={id} className={focusRing}>
                {page === id && <Projects key={visit} group={id} onBack={() => jumpToTab('home')} />}
              </Tabs.Content>
            ))}

            <Tabs.Content value="resume" className={focusRing}>
              {page === 'resume' && (
                <>
                  <section className="mx-auto max-w-[1240px] px-5 pt-12 sm:px-8 sm:pt-16 lg:px-10">
                    <div className="rounded-2xl border border-violet-400/25 bg-[radial-gradient(ellipse_at_top_right,#272044,transparent_70%),#101424] p-7 sm:p-12">
                      <p className="flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[.18em] text-violet-200">
                        <FileText size={16} aria-hidden="true" /> RÉSUMÉ
                      </p>
                      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
                        {profileData.fullName}
                        <span className="text-violet-400"></span>
                      </h1>
                      <p className="mt-3 text-lg font-medium text-violet-200">{profileData.education.degree}</p>
                      <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-slate-300">
                        {profileData.headline}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-3">
                        {resumeFiles.map((file, index) => (
                          <a
                            key={file.format}
                            href={file.href}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors ${
                              index === 0
                                ? 'bg-[#bca4ff] text-[#150d29] hover:bg-[#d2c0ff]'
                                : 'border border-[#47415d] bg-[#141424] text-slate-100 hover:bg-[#23203a]'
                            } ${focusRing}`}
                          >
                            <Download size={15} aria-hidden="true" /> {file.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </section>
                  <Experience />
                  <TechStack />
                </>
              )}
            </Tabs.Content>
          </main>
        </Tabs.Root>
      </div>
    </MotionConfig>
  );
}
