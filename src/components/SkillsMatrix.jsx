import SectionHeader from './SectionHeader.jsx';
import { SKILLS } from '../data.js';

export default function SkillsMatrix({ activeSkill, onSkillChange }) {
  return (
    <section id="skills" className="scroll-mt-20 flex flex-col gap-6">
      <SectionHeader title="Skills & Technologies" />
      <div className="rounded-md border border-light-outline-variant dark:border-white/10 bg-light-surface-container-low dark:bg-[#191b1e] p-5 sm:p-6">
        <div className="flex flex-wrap gap-3">
          {SKILLS.map(({ name, icon, count, filter, tone }) => {
            const pressed = activeSkill === filter;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={pressed}
                onClick={() => onSkillChange(pressed ? null : filter)}
                className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 py-2.5 font-mono text-mono-md ${
                  pressed
                    ? 'border-light-primary dark:border-amber-400 bg-light-secondary-container dark:bg-amber-950/60 text-light-on-secondary-container dark:text-amber-100'
                    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-[#202225] text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                <span className={`text-sm font-bold leading-none ${tone}`} aria-hidden="true">
                  {icon}
                </span>
                <span>{name}</span>
                {count !== undefined && (
                  <span className="rounded-full bg-black/10 px-2 py-1 text-[11px] leading-none text-light-on-surface-variant dark:bg-dark-surface-container-high dark:text-dark-on-surface-variant">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
