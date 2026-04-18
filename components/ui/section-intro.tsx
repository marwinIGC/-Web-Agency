type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionIntro({
  eyebrow,
  title,
  description,
}: SectionIntroProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.34em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-fade">{description}</p>
    </div>
  );
}
