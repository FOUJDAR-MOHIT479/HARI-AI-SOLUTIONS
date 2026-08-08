export default function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C8A66A]">
        {eyebrow}
      </p>

      <h2 className="mt-5 text-[48px] md:text-[72px] leading-tight font-bold tracking-tight text-white">
        {title}
      </h2>

      {description ? (
        <p className="mt-6 mx-auto max-w-[700px] text-lg leading-8 text-gray-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
