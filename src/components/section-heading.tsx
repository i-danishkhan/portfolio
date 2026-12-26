type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  id?: string;
  description?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  id,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-3 sm:mb-12">
      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-muted uppercase">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.015em] text-foreground sm:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  );
}
