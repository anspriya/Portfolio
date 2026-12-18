import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null);

  // Open / close the native <dialog> whenever the selected project changes.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const spec = project?.spec;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="modal-project-title"
      aria-describedby="modal-project-category modal-project-body"
      className="m-auto w-[calc(100%-1rem)] max-w-2xl max-h-[calc(100dvh-1rem)] overflow-y-auto rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface p-0"
    >
      {project && (
        <>
          <header className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-col gap-1">
              <p id="modal-project-category" className="font-mono text-mono-sm text-amber-700 dark:text-amber-300">
                {spec.category}
              </p>
              <h2
                id="modal-project-title"
                className="font-headline text-xl sm:text-headline-md break-words text-light-on-surface dark:text-dark-on-surface"
              >
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              <Icon name="close" />
            </button>
          </header>

          <div id="modal-project-body" className="p-4 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              {project.image && (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="mx-auto max-h-40 max-w-full object-contain rounded border border-light-outline-variant dark:border-dark-outline-variant"
                />
              )}
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">{project.summary}</p>
              <h3 className="font-mono text-mono-sm uppercase text-amber-700 dark:text-amber-300">
                Architecture Notes
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {spec.arch}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-mono text-mono-sm uppercase text-amber-700 dark:text-amber-300">
                Key Features
              </h3>
              <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                {spec.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {spec.stack.map((s) => (
                <span
                  key={s}
                  className="px-2 py-0.5 rounded-sm border border-amber-700/30 dark:border-amber-400/30 bg-light-surface-container dark:bg-dark-surface-container-low font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <footer className="px-4 sm:px-6 py-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
            >
              Close
            </button>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded bg-amber-700 dark:bg-amber-400 font-label text-label-lg text-white dark:text-[#202124] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
            >
              Open Repository
            </a>
          </footer>
        </>
      )}
    </dialog>
  );
}
