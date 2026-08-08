import {
  ArrowRight,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  GitBranch,
  Quote,
  Server,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";

const expertise = [
  {
    title: "AI Infrastructure Strategy",
    description:
      "Define the systems and architecture that keep AI-powered operations reliable and scalable.",
    icon: Server,
  },
  {
    title: "Revenue Operations",
    description:
      "Align demand, sales and delivery so revenue motion is predictable and measurable.",
    icon: TrendingUp,
  },
  {
    title: "CRM & Automation",
    description:
      "Build automated customer workflows that reduce manual handoffs and speed execution.",
    icon: Zap,
  },
  {
    title: "Business Process Design",
    description:
      "Design the operating rhythm that turns strategy into repeatable business performance.",
    icon: GitBranch,
  },
];

const founderCapabilities = [
  {
    title: "AI Infrastructure",
    icon: Server,
  },
  {
    title: "Revenue Operations",
    icon: TrendingUp,
  },
  {
    title: "CRM Automation",
    icon: Zap,
  },
  {
    title: "Business Operating Systems",
    icon: Workflow,
  },
];

const stats = [
  {
    value: "50+",
    label: "AI Workflows Built",
    icon: Bot,
  },
  {
    value: "30+",
    label: "Systems Automated",
    icon: BarChart3,
  },
  {
    value: "2000+",
    label: "Hours Saved",
    icon: CheckCircle2,
  },
  {
    value: "100%",
    label: "Client Focused",
    icon: BriefcaseBusiness,
  },
];

export default function Founder() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-[#070C17] px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-24"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-180px] top-[80px] h-[500px] w-[500px] rounded-full bg-[#D6B06A]/[0.035] blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-220px] top-[260px] h-[500px] w-[500px] rounded-full bg-[#18233A]/30 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1320px]">
        <div className="grid items-start gap-12 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[440px_minmax(0,1fr)] xl:gap-14">

          {/* LEFT — FOUNDER PROFILE */}
          <div className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[26px] border border-[#D6B06A]/50 bg-[#0B1120] shadow-[0_30px_90px_-55px_rgba(0,0,0,0.9)]">

              {/* Founder image */}
              <div className="relative mx-5 mt-5 h-[390px] overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#111827]">
                <img
                  src="/founder.png"
                  alt="Mohit Kumar"
                  className="h-full w-full object-cover object-[center_25%]"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1120] to-transparent" />
              </div>

              {/* Founder information */}
              <div className="px-8 pb-8 pt-7">
                <p className="text-[13px] font-medium uppercase tracking-[0.34em] text-[#D6B06A]">
                  Founder
                </p>

                <h2 className="mt-2 text-[34px] font-semibold leading-tight tracking-[-0.025em] text-white">
                  Mohit Kumar
                </h2>

                <p className="mt-2 text-[17px] font-medium text-[#D6B06A]">
                  Founder & Executive Advisor
                </p>

                <p className="mt-5 max-w-[360px] text-[15px] leading-7 text-[#AEB6C5]">
                  Helping leadership teams replace operational chaos with
                  scalable AI systems.
                </p>

                {/* Capabilities */}
                <div className="mt-7 divide-y divide-white/[0.08]">
                  {founderCapabilities.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#D6B06A]/35 bg-[#0D1423]">
                          <Icon
                            className="h-[17px] w-[17px] text-[#D6B06A]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </div>

                        <span className="text-[15px] font-medium text-[#E7EAF0]">
                          {item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Stats */}
                <div className="mt-7 grid grid-cols-4 overflow-hidden rounded-[16px] border border-white/[0.10] bg-[#0D1423]">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                      <div
                        key={stat.label}
                        className={`px-2 py-4 text-center ${
                          index !== stats.length - 1
                            ? "border-r border-white/[0.08]"
                            : ""
                        }`}
                      >
                        <Icon
                          className="mx-auto h-4 w-4 text-[#D6B06A]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                        <p className="mt-2 text-[18px] font-semibold text-[#D6B06A]">
                          {stat.value}
                        </p>

                        <p className="mt-1 text-[9px] font-medium leading-3 text-[#AEB6C5]">
                          {stat.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — FOUNDER STORY + EXPERTISE */}
          <div className="min-w-0">

            {/* Heading */}
            <div className="max-w-[820px]">
              <p className="text-[13px] font-medium uppercase tracking-[0.34em] text-[#D6B06A]">
                Meet the Founder
              </p>

              <h1 className="mt-5 max-w-[820px] text-[42px] font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-[50px] lg:text-[56px] xl:text-[60px]">
                Helping businesses build
                <br />
                predictable operating systems.
              </h1>

              <p className="mt-6 max-w-[760px] text-[17px] leading-8 text-[#B4BBC8] sm:text-[18px]">
                I partner with leadership teams to eliminate operational
                bottlenecks using AI infrastructure, intelligent automation
                and revenue operations.
              </p>
            </div>

            {/* Executive Expertise */}
            <section className="mt-9 rounded-[24px] border border-white/[0.10] bg-[#0B1120] p-6 shadow-[0_25px_80px_-55px_rgba(0,0,0,0.9)] sm:p-8">
              <p className="text-[13px] font-medium uppercase tracking-[0.34em] text-[#D6B06A]">
                Executive Expertise
              </p>

              <div className="mt-6">
                {expertise.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className={`flex gap-5 py-5 ${
                        index !== 0
                          ? "border-t border-white/[0.09]"
                          : "pt-1"
                      }`}
                    >
                      <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#D6B06A]/45 bg-[#101827]">
                        <Icon
                          className="h-[21px] w-[21px] text-[#D6B06A]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 pt-1">
                        <h3 className="text-[17px] font-semibold text-white sm:text-[18px]">
                          {item.title}
                        </h3>

                        <p className="mt-2 max-w-[720px] text-[14px] leading-6 text-[#AEB6C5] sm:text-[15px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Leadership Quote */}
            <section className="relative mt-5 overflow-hidden rounded-[24px] border border-[#D6B06A]/55 bg-[#0B1120] px-7 py-7 sm:px-8 sm:py-8">
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 h-full w-[2px] bg-[#D6B06A]"
              />

              <div className="flex gap-5">
                <Quote
                  className="mt-1 h-9 w-9 shrink-0 text-[#D6B06A]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <div>
                  <p className="text-[13px] font-medium uppercase tracking-[0.34em] text-[#D6B06A]">
                    Leadership Perspective
                  </p>

                  <blockquote className="mt-5 max-w-[800px] text-[21px] font-medium leading-8 tracking-[-0.01em] text-white sm:text-[24px] sm:leading-9">
                    “The real competitive advantage isn&apos;t AI. It&apos;s
                    the operating system behind the business.”
                  </blockquote>

                  <div className="mt-5 text-right">
                    <p className="text-[15px] font-semibold text-[#D6B06A]">
                      — Mohit Kumar
                    </p>

                    <p className="mt-1 text-[13px] text-[#8F98A8]">
                      Founder & Executive Advisor
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA */}
            <div className="mt-5">
              <a
                href="https://calendly.com/kumarmohit111555/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[54px] min-w-[280px] items-center justify-center rounded-full bg-[#D6B06A] px-8 text-[15px] font-semibold text-[#070C17] transition-all duration-200 hover:bg-[#E2C17C] hover:shadow-[0_10px_35px_-15px_rgba(214,176,106,0.8)]"
              >
                Book Executive Strategy Call

                <ArrowRight
                  className="ml-3 h-[18px] w-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}