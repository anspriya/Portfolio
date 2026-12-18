import Icon from './Icon.jsx';
import SectionHeader from './SectionHeader.jsx';
import { PROJECTS, PROJECT_FILTERS } from '../data.js';

const cardBase =
  'project-card rounded-md border bg-light-surface-container-low dark:bg-dark-surface-container-low';

function stateClasses(project, activeSkill) {
  if (!activeSkill) return 'border-light-outline-variant dark:border-dark-outline-variant';
  return project.skills.includes(activeSkill)
    ? 'border-amber-700 dark:border-amber-400'
    : 'border-light-outline-variant dark:border-dark-outline-variant opacity-45';
}

function Tag({ children }) {
  return (
    <span className="px-2 py-0.5 rounded-sm border border-amber-700/25 dark:border-amber-400/25 bg-light-surface-container dark:bg-dark-surface-container font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
      {children}
    </span>
  );
}

function FeaturedCard({ project, activeSkill, onOpen }) {
  return (
    <article
      className={`${cardBase} ${stateClasses(project, activeSkill)} group h-full overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-amber-700 dark:hover:border-amber-400`}
    >
      <div>
        <div className="aspect-video w-full bg-light-surface-container dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <div className="p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {project.title}
            </h4>
            <span className="font-mono text-mono-sm text-amber-700 dark:text-amber-300 shrink-0">
              {project.categoryLabel}
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.summary}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </div>
      <footer className="px-5 py-3.5 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
        >
          GitHub
        </a>
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="font-mono text-mono-md text-amber-700 dark:text-amber-300"
        >
          Architecture →
        </button>
      </footer>
    </article>
  );
}

function CompactRow({ project, activeSkill, onOpen }) {
  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(project);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={handleKey}
      className={`${cardBase} ${stateClasses(project, activeSkill)} build-row-cursor px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors duration-200 hover:border-amber-700 dark:hover:border-amber-400 hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400`}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <span className="font-mono text-mono-sm text-amber-700 dark:text-amber-300">{project.number}</span>
          <h4 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
            {project.title}
          </h4>
        </div>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {project.summary}
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {project.meta}
        </span>
        <Icon name="arrow_outward" className="text-amber-700 dark:text-amber-300" />
      </div>
    </div>
  );
}

export default function Projects({ category, onCategoryChange, activeSkill, onClearSkill, onOpenProject }) {
  const visible = PROJECTS.filter((p) => category === 'all' || p.category === category);
  const featured = visible.filter((p) => p.featured);
  const compact = visible.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-20 flex flex-col gap-6">
      <SectionHeader title="Projects Showcase">
        <div
          role="tablist"
          aria-label="Project categories"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
        >
          {PROJECT_FILTERS.map((f) => {
            const selected = category === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onCategoryChange(f.key)}
                className={`px-3 py-1.5 rounded-sm font-mono text-mono-md transition-colors duration-state-change ease-state-change ${
                  selected
                    ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-amber-700 dark:text-amber-300'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </SectionHeader>

      {activeSkill && (
        <div className="rounded border border-amber-700/40 dark:border-amber-400/40 bg-light-surface-container-low dark:bg-dark-surface-container-low px-4 py-2.5 flex items-center justify-between gap-3">
          <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
            Highlighting builds using{' '}
            <span className="text-amber-700 dark:text-amber-300 font-semibold">{activeSkill}</span>
          </p>
          <button
            type="button"
            onClick={onClearSkill}
            className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            Clear Highlight
          </button>
        </div>
      )}

      {featured.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Featured Builds
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 items-stretch">
            {featured.map((p) => (
              <FeaturedCard key={p.id} project={p} activeSkill={activeSkill} onOpen={onOpenProject} />
            ))}
          </div>
        </div>
      )}

      {compact.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            More Builds
          </h3>
          <div className="flex flex-col gap-2.5">
            {compact.map((p) => (
              <CompactRow key={p.id} project={p} activeSkill={activeSkill} onOpen={onOpenProject} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
