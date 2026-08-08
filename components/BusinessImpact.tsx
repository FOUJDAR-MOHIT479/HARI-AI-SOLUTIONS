import { BarChart3, Bolt, Link, TrendingUp, Zap } from "lucide-react";

const metrics = [
  {
    icon: Bolt,
    title: "Respond Faster",
    description:
      "Capture and act on opportunities in seconds instead of hours.",
  },
  {
    icon: TrendingUp,
    title: "Higher Conversion",
    description:
      "Increase pipeline velocity with intelligent follow-up and routing.",
  },
  {
    icon: Zap,
    title: "Less Manual Work",
    description:
      "Free teams from repetitive tasks so they can focus on revenue-driving work.",
  },
  {
    icon: Link,
    title: "Connected Systems",
    description:
      "Ensure AI, CRM and workflows operate as one reliable system.",
  },
  {
    icon: BarChart3,
    title: "Better Visibility",
    description:
      "Give leaders real-time clarity over performance, risk and capacity.",
  },
];

export default function BusinessImpact() {
  return (
    <section
      id="business-impact"
      className="relative overflow-hidden bg-[#070C17] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-[720px]" data-reveal>
          <p className="text-[14px] font-medium uppercase tracking-[0.30em] text-[#C8A66A]">
            Business Impact
          </p>

          <h2 className="mt-6 text-[42px] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[52px]">
            AI should be judged by its impact on speed, efficiency and
            visibility.
          </h2>

          <p className="mt-7 max-w-[650px] text-[18px] leading-8 text-[#B3BAC7]">
            We build systems that make business performance more predictable.
          </p>
        </div>

        {/* Impact Cards */}
        <div
          className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5"
          data-reveal
        >
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const isFeatured = index === 2;

            return (
              <article
                key={metric.title}
                className={`group min-h-[390px] rounded-[28px] border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  isFeatured
                    ? "border-[#C8A66A]/70 bg-[#171D2A] shadow-[0_20px_70px_-45px_rgba(200,166,106,0.5)]"
                    : "border-white/10 bg-[#111722] hover:border-[#C8A66A]/30 hover:bg-[#151B27]"
                }`}
              >
                {/* Icon */}
                <div
                  className={`flex h-[68px] w-[68px] items-center justify-center rounded-full border transition-all duration-300 ${
                    isFeatured
                      ? "border-[#C8A66A] bg-[#C8A66A] text-[#070C17]"
                      : "border-[#C8A66A]/50 bg-[#C8A66A]/10 text-[#C8A66A] group-hover:border-[#C8A66A] group-hover:bg-[#C8A66A] group-hover:text-[#070C17]"
                  }`}
                >
                  <Icon
                    className="h-7 w-7"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>

                {/* Small gold divider */}
                <div className="mt-6 h-px w-7 bg-[#C8A66A]" />

                {/* Title */}
                <h3 className="mt-6 max-w-[190px] text-[26px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
                  {metric.title}
                </h3>

                {/* Description */}
                <p className="mt-6 max-w-[205px] text-[16px] leading-8 text-[#B3BAC7]">
                  {metric.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Closing Statement */}
        <div
          className="mt-10 rounded-[24px] border border-white/10 bg-[#111722] px-8 py-9 sm:px-10 sm:py-10 lg:px-12"
          data-reveal
        >
          <div className="flex items-start gap-6">
            <div className="hidden shrink-0 pt-1 text-[54px] leading-none text-[#C8A66A] sm:block">
              “
            </div>

            <p className="max-w-[1050px] text-[20px] leading-9 text-white sm:text-[22px]">
              “We don&apos;t deploy AI experiments. We build operational
              infrastructure that improves revenue, reduces risk and scales
              reliably.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}