export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F19] pt-40 pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C8A66A22,transparent_45%)]" />

      <div className="relative max-w-7xl mx-auto px-8">

        <span className="inline-flex items-center rounded-full border border-[#C8A66A]/40 bg-[#C8A66A]/10 px-4 py-2 text-sm text-[#C8A66A]">
          AI Infrastructure & Revenue Operations Consulting
        </span>

        <h1 className="mt-8 max-w-4xl text-6xl font-bold leading-tight tracking-tight">
          Real Estate Moves Fast.
          <br />
          <span className="text-[#C8A66A]">
            Your Operations Should Too.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-8 text-gray-300">
          HARI AI Solutions helps real estate businesses build intelligent
          lead response systems, automate follow-up, optimize CRM workflows,
          and modernize operations so every opportunity is handled quickly
          and consistently.
        </p>

        <div className="mt-12 flex flex-wrap gap-4">

          <a
            href="https://calendly.com/kumarmohit111555/30min"
            target="_blank"
            className="rounded-full bg-[#C8A66A] px-8 py-4 font-semibold text-black transition hover:scale-105"
          >
            Book Strategy Call
          </a>

          <a
            href="#solutions"
            className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-[#C8A66A]"
          >
            Explore Solutions
          </a>

        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-4">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h3 className="font-semibold text-[#C8A66A]">
              AI Voice Reception
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Capture every incoming lead instantly.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h3 className="font-semibold text-[#C8A66A]">
              CRM Optimization
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Keep your pipeline organized and actionable.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h3 className="font-semibold text-[#C8A66A]">
              Automated Follow-up
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Never let promising leads go cold.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h3 className="font-semibold text-[#C8A66A]">
              Workflow Automation
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Remove repetitive work so your team can focus on clients.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}