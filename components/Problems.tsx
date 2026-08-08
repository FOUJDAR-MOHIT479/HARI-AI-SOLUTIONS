import { TrendingDown, Workflow, Zap } from "lucide-react";

const challenges = [
  {
    icon: Zap,
    title: "Slow Response Times",
    description:
      "Buyers often contact multiple brokerages. The first team to respond usually earns the conversation.",
  },
  {
    icon: TrendingDown,
    title: "Missed Follow-up",
    description:
      "Manual follow-up is inconsistent. Promising opportunities are often forgotten before they convert.",
  },
  {
    icon: Workflow,
    title: "Disconnected Operations",
    description:
      "CRM systems, phone calls, forms and workflows rarely work together, creating unnecessary friction across the business.",
  },
];

export default function Problems() {
  return (
    <section id="problems" className="bg-white py-[100px] text-[#080808]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-8">
        <div className="max-w-[760px]">
          <p className="text-[14px] font-semibold uppercase tracking-[0.28em] text-[#D6B06A]">
            THE CHALLENGE
          </p>
          <h1 className="mt-6 text-[50px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#050505] sm:text-[52px] lg:text-[54px]">
            Growth Shouldn't Create Chaos.
          </h1>
          <p className="mt-7 max-w-[760px] text-[18px] leading-[1.8] text-[#536174]">
            Most real estate businesses don't have a lead problem. They have an operational consistency problem. Slow response times, missed follow-ups and disconnected systems quietly reduce conversions every day.
          </p>
        </div>

        <div className="mt-[65px] grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((challenge) => {
            const Icon = challenge.icon;

            return (
              <article
                key={challenge.title}
                className="flex min-h-[270px] flex-col rounded-[28px] border border-[#E5E7EB] bg-white p-8 shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
              >
                <Icon className="h-8 w-8 stroke-[#D6B06A]" strokeWidth={2} aria-hidden="true" />
                <div className="mt-8 flex-1">
                  <h2 className="text-[26px] font-bold leading-[1.2] text-[#080808]">
                    {challenge.title}
                  </h2>
                  <p className="mt-4 text-[17px] leading-[1.65] text-[#536174]">
                    {challenge.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
