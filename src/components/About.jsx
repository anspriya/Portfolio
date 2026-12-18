import Icon from './Icon.jsx';
import { ACHIEVEMENTS, LEARNING_TOPICS, STATS } from '../data.js';
import profileImage from '../assets/pic.jpg';

const panel =
  'rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low';

const learningStatusStyles = {
  covered:
    'border-light-primary/30 bg-light-secondary-container text-light-on-secondary-container dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300',
  built:
    'border-light-primary/30 bg-light-secondary-container text-light-on-secondary-container dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300',
  exploring:
    'border-light-primary/40 text-light-primary dark:border-amber-400/40 dark:text-amber-300',
};

const learningStageFillStyles = {
  covered: 'bg-amber-400',
  built: 'bg-amber-400',
  exploring: 'bg-amber-400',
};

function TopicTag({ children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant/50 bg-light-surface-container dark:bg-dark-surface-container-lowest px-2 py-1 font-mono text-[10px] lowercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
      <Icon name="sell" size={12} className="text-light-primary dark:text-amber-400" />
      {children}
    </span>
  );
}

function CurrentlyLearning() {
  return (
    <div className={`${panel} min-w-0 p-5 flex flex-col justify-between gap-4`}>
      <header className="flex items-center justify-between gap-3">
        <h2 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
          Currently Learning
        </h2>
        <span className="font-mono text-mono-sm uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
          LEARNING LOG
        </span>
      </header>

      <div className="grid flex-1 content-start items-start grid-cols-1 sm:grid-cols-2 gap-3">
        {LEARNING_TOPICS.map((topic) => (
          <article
            key={topic.id}
            className="flex flex-col gap-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant/60 bg-light-surface-container-low dark:bg-dark-surface-container p-3"
          >
            <div className="flex min-w-0 items-center justify-between gap-2">
              <h3 className="min-w-0 flex-1 truncate font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                {topic.title}
              </h3>
              <span
                className={`inline-flex shrink-0 items-center rounded-full border px-2 py-1 font-mono text-mono-sm ${learningStatusStyles[topic.statusVariant]}`}
              >
                {topic.status}
              </span>
            </div>

            <p className="min-h-[2.5rem] line-clamp-2 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {topic.description}
            </p>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span>Stage</span>
                <span className="truncate text-light-on-surface dark:text-dark-on-surface">{topic.stageLabel}</span>
              </div>
              <div
                className="flex gap-1.5"
                role="img"
                aria-label={`Stage ${topic.stageLabel}, ${topic.stageStep} of 3 steps complete`}
              >
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`h-1.5 flex-1 rounded-full ${
                      step <= topic.stageStep
                        ? learningStageFillStyles[topic.statusVariant]
                        : 'bg-light-outline-variant dark:bg-dark-surface-container-high'
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span>Concepts</span>
                <span>Practice</span>
                <span>Build</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {topic.tags.map((tag) => (
                <TopicTag key={`${topic.id}-${tag}`}>{tag}</TopicTag>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function RecentAchievements() {
  return (
    <div className={`${panel} min-w-0 p-5 flex flex-col justify-between gap-4`}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
          Recent Achievements
        </h2>
        <span className="font-mono text-mono-sm uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
          MILESTONES
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3">
        {ACHIEVEMENTS.map((a) => (
          <article
            key={a.title}
            className="rounded-xl border border-light-outline-variant dark:border-dark-outline-variant/60 bg-light-surface-container-low dark:bg-dark-surface-container p-3 flex flex-col gap-2.5"
          >
            <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface text-balance">
              {a.title}
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-balance">
              {a.body}
            </p>
            <div className="flex items-start gap-1.5 text-light-primary dark:text-amber-400">
              <Icon name="trending_up" size={14} className="mt-0.5 shrink-0" />
              <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">{a.outcome}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 flex flex-col gap-6 sm:gap-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 border-b border-light-outline-variant dark:border-dark-outline-variant pb-6 sm:pb-8">
        <div className="flex flex-col gap-4 w-full max-w-2xl min-w-0">
          <div className="flex flex-col md:flex-row md:items-center gap-4 min-w-0">
            <a
              href={profileImage}
              target="_blank"
              rel="noreferrer"
              aria-label="Open full-size profile photo in a new tab"
              className="shrink-0 cursor-zoom-in rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
            >
              <img
                src={profileImage}
                alt="Andalpriyadharshini A"
                className="h-40 w-40 rounded-full object-cover object-center ring-2 ring-amber-600/30 dark:ring-amber-400/30 sm:h-48 sm:w-48"
              />
            </a>
            <h1 className="about-name min-w-0 max-w-full font-mono text-xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface text-balance">
              Andal<span className="text-amber-700 dark:text-amber-300">priyadharshini.A</span></h1>
          </div>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Aspiring Full Stack Developer &amp; Computer Science Engineering student at Velammal Engineering College (Class of
            2027, 8.86 CGPA). Equipped with a solid foundation in C++ and Python, specializing in full-stack web
            applications, real-time systems, and applied AI.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-amber-700 dark:bg-amber-400 text-white dark:text-[#202124] font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
          >
            Connect
            <Icon name="arrow_forward" />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-lg"
          >
            Inspect Builds
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 items-stretch">
        {STATS.map((s) => (
          <article key={s.label} className={`h-full ${panel} p-5 flex flex-col justify-between gap-3`}>
            <header className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {s.label}
              </span>
            </header>
            <div>
              <p className="font-headline text-headline-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                {s.value}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {s.caption}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-stretch">
        <CurrentlyLearning />
        <RecentAchievements />
      </div>
    </section>
  );
}
