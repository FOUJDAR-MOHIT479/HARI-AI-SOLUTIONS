export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F19] pt-36 pb-24" data-reveal>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C8A66A22,transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-[#C8A66A]/40 bg-[#C8A66A]/10 px-4 py-2 text-sm text-[#C8A66A] tracking-[0.2em]">
          AI infrastructure and revenue operations advisory
        </span>

        <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
          Convert inbound demand into predictable revenue.
          <br />
          <span className="text-[#C8A66A]">Operations that keep every opportunity moving.</span>
        </h1>

        <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-300">
          HARI AI helps executive teams connect voice, CRM and workflow execution so lead response, follow-up and delivery become dependable.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="https://calendly.com/kumarmohit111555/30min"
            target="_blank"
            className="rounded-full bg-[#C8A66A] px-8 py-4 text-sm font-semibold text-black transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
          >
            Book Strategy Call
          </a>

          <a
            href="#solutions"
            className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C8A66A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
          >
            Explore Solutions
          </a>
        </div>

        <div className="mt-16" />
      </div>
    </section>
  );
}
