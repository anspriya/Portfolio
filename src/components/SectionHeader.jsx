export default function SectionHeader({ title, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-4">
      <div className="flex flex-col gap-1">
        <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
