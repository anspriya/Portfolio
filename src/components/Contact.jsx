import Icon from './Icon.jsx';
import { EMAIL, SOCIAL_LINKS } from '../data.js';
import { useCopyEmail } from '../hooks.js';

export default function Contact() {
  const [copied, copy] = useCopyEmail();

  return (
    <section
      id="contact"
      className="scroll-mt-20 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-4 sm:p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6"
    >
      <div className="flex flex-col gap-2 max-w-xl">
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Let&apos;s Connect!
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Interested in collaborating or have a project in mind? Reach out directly via email or inspect my work on
          GitHub, LinkedIn, and LeetCode.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
        <button
          type="button"
          onClick={copy}
          className="col-span-2 sm:col-span-1 min-w-0 inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded bg-amber-700 dark:bg-amber-400 text-white dark:text-[#202124] font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
        >
          <Icon name="mail" />
          <span className="truncate">{copied ? 'Copied' : EMAIL}</span>
        </button>
        {SOCIAL_LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-mono text-mono-md"
          >
            {l.label}
          </a>
        ))}
      </div>
    </section>
  );
}
