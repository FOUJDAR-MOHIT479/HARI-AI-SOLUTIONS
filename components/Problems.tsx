export default function Problems() {
  return (
    <section className="bg-white py-28 text-black" id="problems">
      <div className="mx-auto max-w-7xl px-8">

        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8A66A]">
            The Challenge
          </p>

          <h2 className="mt-4 text-5xl font-bold leading-tight">
            Growth Shouldn&apos;t Create Chaos.
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            Most real estate businesses don&apos;t have a lead problem.
            They have an operational consistency problem.
            Slow response times, missed follow-ups and disconnected systems
            quietly reduce conversions every day.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          <div className="rounded-3xl border border-gray-200 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-5 text-4xl">⚡</div>

            <h3 className="text-2xl font-semibold">
              Slow Response Times
            </h3>

            <p className="mt-4 text-gray-600">
              Buyers often contact multiple brokerages.
              The first team to respond usually earns the conversation.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-5 text-4xl">📉</div>

            <h3 className="text-2xl font-semibold">
              Missed Follow-up
            </h3>

            <p className="mt-4 text-gray-600">
              Manual follow-up is inconsistent.
              Promising opportunities are often forgotten before they convert.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-5 text-4xl">🏗️</div>

            <h3 className="text-2xl font-semibold">
              Disconnected Operations
            </h3>

            <p className="mt-4 text-gray-600">
              CRM systems, phone calls, forms and workflows rarely work together,
              creating unnecessary friction across the business.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}