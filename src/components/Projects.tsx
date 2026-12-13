import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { playWolfHowl } from '../utils/playWolfHowl';
import {
  Activity,
  Archive,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bitcoin,
  Bot,
  Brain,
  ClipboardList,
  Coffee,
  Cpu,
  ExternalLink,
  FlaskConical,
  CalendarDays,
  Gamepad2,
  Github,
  GraduationCap,
  HeartPulse,
  Lock,
  MailCheck,
  Monitor,
  Network,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import {
  profileData,
  projectGroups,
  projects,
  type ProjectGroupId,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectArtwork } from './PortfolioArtwork';

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300';

const groupIcons = {
  school: GraduationCap,
  personal: FlaskConical,
} as const;

const projectIcons: Record<string, typeof Brain> = {
  'elroi-ux-redesign': ShieldCheck,
  cognishift: Brain,
  'down-under': HeartPulse,
  'neurotech-aac': Activity,
  'csc411-ai-agent': Bot,
  'csc422-alda-project': Brain,
  'csc342-studentlife-planner': CalendarDays,
  'csc246-game-server': Network,
  'csc326-wolfcafe': Coffee,
  'csc230-zip-compressor': Cpu,
  'csc316-user-activity-log-manager': ClipboardList,
  cageintel: Trophy,
  courtvision: Trophy,
  'hypr-wallpaper': Monitor,
  'password-manager': Lock,
  'bitcoin-scraper': Bitcoin,
  'space-invaders': Gamepad2,
  'email-spam-classifier': MailCheck,
};

function getGroup(group: ProjectGroupId) {
  return projectGroups.find((item) => item.id === group)!;
}

function getProjectsByGroup(group: ProjectGroupId): ProjectItem[] {
  return projects.filter((project) => project.group === group);
}

function formatCountLabel(count: number): string {
  return `${count} ${count === 1 ? 'project' : 'projects'}`;
}

export function ProjectGateway({ group, onOpen }: { group: ProjectGroupId; onOpen: () => void }) {
  const { title, label, description, surface, color, hover, badge } = getGroup(group);
  const Icon = groupIcons[group];
  const count = getProjectsByGroup(group).length;
  const reducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={reducedMotion ? undefined : { y: -4, scale: 1.015 }}
      whileTap={reducedMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={`group relative isolate grid min-h-[186px] cursor-pointer grid-cols-[1fr_minmax(100px,34%)] overflow-hidden rounded-2xl border text-left transition-colors sm:min-h-[198px] sm:grid-cols-[1fr_minmax(135px,39%)] ${surface} ${hover} ${focusRing}`}
    >
      <span className="relative z-10 flex min-w-0 flex-col items-start justify-center py-5 pl-4 sm:pl-6">
        <span className={`mb-3 inline-flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[.12em] ${color}`}>
          <Icon size={17} aria-hidden="true" /> {label}
        </span>
        <span className="text-xl leading-tight font-bold tracking-tight text-white sm:text-[25px]">{title}</span>
        <span className="mt-2 max-w-[31ch] text-[14px] leading-snug text-slate-300">{description}</span>
        <span className={`mt-4 rounded-full border px-2.5 py-0.5 font-mono text-[12px] ${badge} ${color}`}>
          {formatCountLabel(count)}
        </span>
      </span>
      <span className="relative flex min-w-0 items-center justify-center">
        <span className="block w-[145%] max-w-[275px] shrink-0 transition-transform duration-300 group-hover:scale-105 sm:w-[132%]">
          <ProjectArtwork group={group} />
        </span>
      </span>
      <span className={`absolute top-3 right-3 grid size-8 place-items-center rounded-full border transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:top-4 sm:right-4 ${badge} ${color}`}>
        <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </motion.button>
  );
}

export function Projects({ group, onBack }: { group: ProjectGroupId; onBack: () => void }) {
  const { title, label, description, surface, color, badge } = getGroup(group);
  const items = getProjectsByGroup(group);
  const reducedMotion = useReducedMotion();
  const [howlCount, setHowlCount] = useState(group === 'school' ? 1 : 0);
  const [schoolFilter, setSchoolFilter] = useState<'all' | 'course' | 'org'>('all');

  function triggerHowl() {
    if (group !== 'school') return;
    setHowlCount((count) => count + 1);
    playWolfHowl();
  }

  const courseItems = items.filter((project) => project.subgroup === 'course');
  const orgItems = items.filter((project) => project.subgroup === 'org');

  const renderActiveCard = (project: ProjectItem) => {
    const Icon = projectIcons[project.id] ?? FlaskConical;
    return (
      <article
        key={project.id}
        className="flex flex-col items-start rounded-xl border border-[#30334c] bg-[#111525] p-5 sm:p-6"
      >
        <div className="mb-4 flex w-full items-start justify-between gap-3">
          <div className={`grid size-11 place-items-center rounded-lg border ${badge} ${color}`}>
            <Icon size={21} aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[12px] text-slate-400">{project.period}</span>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className={`grid size-9 place-items-center rounded-md border border-[#30334c] text-slate-300 transition-colors hover:border-violet-400/60 hover:text-white ${focusRing}`}
              >
                <Github size={16} aria-hidden="true" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live link`}
                className={`grid size-9 place-items-center rounded-md border border-[#30334c] text-slate-300 transition-colors hover:border-violet-400/60 hover:text-white ${focusRing}`}
              >
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <p className={`font-mono text-[13px] ${color}`}>{project.category}</p>
        <h3 className="mt-1 text-[23px] font-bold tracking-tight text-white">{project.title}</h3>
        {project.award && (
          <p className="mt-2 rounded-md border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[12px] text-amber-200">
            {project.award}
          </p>
        )}
        <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-slate-300">{project.description}</p>
        <ul className="mt-3 mb-5 space-y-1.5 text-[14px] leading-relaxed text-slate-300/90">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2">
              <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${group === 'school' ? 'bg-red-400' : 'bg-fuchsia-400'}`} />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2">
          {project.tech.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-[#343a56] bg-[#1b2036] px-2.5 py-1 text-[12px] text-slate-200"
            >
              {tool}
            </li>
          ))}
        </ul>
      </article>
    );
  };

  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1240px] px-5 pt-7 pb-20 sm:px-8 lg:px-10"
    >
      <button
        type="button"
        onClick={onBack}
        className={`mb-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md text-[14px] font-semibold text-slate-300 hover:text-white ${focusRing}`}
      >
        <ArrowLeft size={16} aria-hidden="true" /> Back to home
      </button>

      <div className={`grid items-center overflow-hidden rounded-2xl border px-6 pt-7 sm:grid-cols-[1fr_.75fr] sm:px-10 sm:py-7 ${surface}`}>
        <div>
          <p className={`font-mono text-[12px] font-semibold tracking-[.18em] ${color}`}>{label}</p>
          <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-3 max-w-md text-[16px] leading-relaxed text-slate-300">{description}</p>
        </div>
        <div className="mx-auto w-full max-w-[320px] sm:mr-0 sm:max-w-[370px]">
          {group === 'school' ? (
            <button
              type="button"
              onClick={triggerHowl}
              aria-label="Make Tuffy Wolf howl"
              className={`block w-full cursor-pointer rounded-xl ${focusRing}`}
            >
              <ProjectArtwork group={group} animated howl={howlCount} />
            </button>
          ) : (
            <ProjectArtwork group={group} animated />
          )}
        </div>
      </div>

      {group === 'school' ? (
        <div className="mt-9 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div role="group" aria-label="Filter school projects" className="inline-flex flex-wrap gap-2 rounded-xl border border-[#30334c] bg-[#0e1220] p-1.5">
              {[
                { id: 'all' as const, label: `All (${items.length})` },
                { id: 'course' as const, label: `Course Projects (${courseItems.length})` },
                { id: 'org' as const, label: `Organizations & Hackathons (${orgItems.length})` },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSchoolFilter(option.id)}
                  className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    schoolFilter === option.id
                      ? 'bg-[#cc0000]/85 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-[#1a1f36] hover:text-white'
                  } ${focusRing}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {(schoolFilter === 'all' || schoolFilter === 'course') && (
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Course Projects</h2>
                  <p className="mt-1 text-sm text-slate-400">NC State Computer Science coursework</p>
                </div>
                <span className={`rounded-full border px-3 py-1 font-mono text-[12px] ${badge} ${color}`}>
                  {formatCountLabel(courseItems.length)}
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {courseItems.map(renderActiveCard)}
              </div>
            </div>
          )}

          {(schoolFilter === 'all' || schoolFilter === 'org') && (
            <div className={schoolFilter === 'all' ? 'border-t border-[#242638] pt-9' : ''}>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Organizations &amp; Hackathons
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Student org engineering, assistive tech, and award-winning hackathon builds
                  </p>
                </div>
                <span className={`rounded-full border px-3 py-1 font-mono text-[12px] ${badge} ${color}`}>
                  {formatCountLabel(orgItems.length)}
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {orgItems.map(renderActiveCard)}
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="mt-9 mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Projects</h2>
            <span className={`rounded-full border px-3 py-1 font-mono text-[12px] ${badge} ${color}`}>
              {formatCountLabel(items.filter((project) => !project.deprecated).length)}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {items.filter((project) => !project.deprecated).map(renderActiveCard)}
          </div>
        </>
      )}

      {items.some((project) => project.deprecated) && (
        <div className="mt-12 border-t border-[#242638] pt-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-200 sm:text-2xl">
              <Archive size={20} aria-hidden="true" className="text-slate-400" />
              Archive &amp; Older Projects
            </h2>
            <span className="rounded-full border border-slate-600/50 bg-slate-800/60 px-3 py-1 font-mono text-[12px] text-slate-300">
              Deprecated / Earlier Work
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {items
              .filter((project) => project.deprecated)
              .map((project) => {
                const Icon = projectIcons[project.id] ?? FlaskConical;
                return (
                  <article
                    key={project.id}
                    className="flex flex-col items-start rounded-xl border border-[#26293d] bg-[#0e1220]/90 p-5 opacity-90 sm:p-6"
                  >
                    <div className="mb-4 flex w-full items-start justify-between gap-3">
                      <div className="grid size-10 place-items-center rounded-lg border border-slate-700/70 bg-slate-800/60 text-slate-300">
                        <Icon size={19} aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[12px] text-slate-400">{project.period}</span>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className={`grid size-9 place-items-center rounded-md border border-[#30334c] text-slate-300 transition-colors hover:border-violet-400/60 hover:text-white ${focusRing}`}
                          >
                            <Github size={16} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="font-mono text-[12px] text-slate-400">{project.category}</p>
                    <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-100">{project.title}</h3>
                    <p className="mt-2 mb-4 max-w-[56ch] text-[14px] leading-relaxed text-slate-300/90">
                      {project.description}
                    </p>
                    <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2">
                      {project.tech.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-full border border-[#2c3148] bg-[#161a2c] px-2.5 py-1 text-[12px] text-slate-300"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
          </div>
        </div>
      )}

      <a
        href={profileData.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md text-[14px] font-semibold text-slate-300 hover:text-white ${focusRing}`}
      >
        <Github size={16} aria-hidden="true" /> See my GitHub profile <ArrowRight size={15} aria-hidden="true" />
      </a>
    </motion.section>
  );
}
