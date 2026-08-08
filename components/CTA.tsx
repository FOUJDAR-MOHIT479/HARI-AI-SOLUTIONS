import { ArrowRight, CheckCircle2 } from "lucide-react";

const badges = [
  "Operational Audit",
  "Revenue Opportunity Review",
  "AI Roadmap & Workflow Assessment",
];

export default function CTA() {
  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-[#070C17] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-10">
        <div className="grid gap-8 rounded-[32px] border border-white/10 bg-[#0F1522] p-8 shadow-[0_45px_130px_-90px_rgba(255,255,255,0.25)] lg:grid-cols-[1.4fr_0.8fr] lg:p-12">

          {/* LEFT */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.32em] text-[#C8A66A]">
                EXECUTIVE REVIEW & ROADMAP
              </p>

              <h2 className="mt-6 max-w-[760px] text-[42px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[48px]">
                Book a premium session that turns operational problems into
                clear growth plans.
              </h2>

              <p className="mt-7 max-w-[720px] text-[18px] leading-8 text-[#B3BAC7]">
                This session identifies operational waste, revenue opportunity
                and a clear AI-enabled path to more predictable performance.
              </p>
            </div>

            {/* Review badges */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {badges.map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-3 rounded-[20px] border border-white/10 bg-white/5 px-5 py-4 text-sm text-gray-100 transition duration-300 hover:-translate-y-0.5 hover:border-[#C8A66A]/30 hover:bg-white/10"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#C8A66A]/10 text-[#C8A66A]">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>

                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — BOOKING */}
          <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#171D2A] p-8">
            <div className="space-y-4">
              <h3 className="text-3xl font-semibold text-white">
                Start with a conversation
              </h3>

              <p className="text-[16px] leading-7 text-[#B3BAC7]">
                Every engagement begins with understanding your business—not
                selling software.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">

              {/* Calendly */}
              <a
                href="https://calendly.com/kumarmohit111555/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[64px] items-center justify-center rounded-full bg-[#C8A66A] px-6 py-4 text-sm font-semibold text-black transition duration-200 hover:-translate-y-0.5 hover:bg-[#D2AF58] hover:shadow-[0_12px_35px_-18px_rgba(200,166,106,0.8)]"
              >
                Book Executive Strategy Session

                <ArrowRight className="ml-3 h-4 w-4" />
              </a>

              {/* Email */}
              <a
                href="mailto:mohit@hariaiconsulting.com"
                className="inline-flex min-h-[64px] items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-[#C8A66A]/40 hover:bg-white/10"
              >
                Email HARI AI
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}