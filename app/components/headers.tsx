interface HeaderProp {
  id?: string;
  eyebrow?: string;
  heading: string;
  subtitle?: string;
}

export const Header = ({ id, eyebrow, heading, subtitle }: HeaderProp) => {
  return (
    <div className="flex flex-col gap-2 mb-2">
      {eyebrow && (
        <div className="flex items-center gap-2">
          <span className="h-[2px] w-6 bg-primary rounded-full" />
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary-fade font-semibold">
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        id={id}
        className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
      >
        {heading}
      </h2>
      {subtitle && (
        <p className="text-muted text-sm sm:text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
