export default function BusinessOutcome({ raw }: { raw: string }) {
  // Render exact provided copy, preserving line breaks and casing.
  const lines = raw.split("\n");
  return (
    <div className="mt-6">
      {lines.map((line, idx) => (
        <p
          key={idx}
          className={`${
            idx === 0 ? "text-sm uppercase tracking-[0.25em] text-[#C8A66A]" : "mt-2 text-lg font-semibold text-white"
          }`}
        >
          {line}
        </p>
      ))}
    </div>
  );
}
