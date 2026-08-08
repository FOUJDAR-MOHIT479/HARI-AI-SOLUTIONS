import { CheckSquare, Layers, Repeat, ServerCog, ShieldCheck, Users } from "lucide-react";

const cards = [
  {
    icon: CheckSquare,
    title: "Business-first strategy",
    description:
      "We start with the outcomes your leadership team cares about, not the latest feature set.",
  },
  {
    icon: Layers,
    title: "Enterprise-grade integrations",
    description:
      "Systems are connected thoughtfully so data flows cleanly across your CRM, operations and customer touchpoints.",
  },
  {
    icon: Repeat,
    title: "Long-term optimization",
    description:
      "We design solutions that improve over time through continuous performance refinement and operational insight.",
  },
  {
    icon: Users,
    title: "Human-centered automation",
    description:
      "Automation is built around the people who use it, reducing friction while preserving control and clarity.",
  },
  {
    icon: ServerCog,
    title: "Scalable architecture",
    description:
      "The operating infrastructure is designed to support growth without adding administrative complexity.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent implementation",
    description:
      "Every step is planned and communicated so executives can track progress and expected business impact.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-[#090b12] py-24 text-white" id="why-choose" data-reveal>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A66A]">
            WHY BUSINESSES CHOOSE HARI AI
          </p>
          <h2 className="mt-5 text-5xl font-bold leading-tight tracking-tight">
            Trusted by leaders who need reliable execution at scale.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            We help growth-oriented organizations move from fragmented operations to a single operating rhythm that supports both speed and control.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                data-reveal
                className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_24px_80px_-55px_rgba(255,255,255,0.25)] transition duration-300 ease-out hover:-translate-y-1 hover:border-[#C8A66A]/30 hover:bg-white/10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#C8A66A]/10 text-[#C8A66A] transition duration-300 group-hover:bg-[#C8A66A] group-hover:text-black">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-gray-300">{card.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {[
            {
              title: "Proven delivery model",
              description:
                "We plan and deliver AI-enabled operating systems in a way that aligns with executive priorities and business risk tolerance.",
            },
            {
              title: "Executive feedback",
              description:
                "Leaders value clear implementation milestones, measurable outcomes and better operational visibility.",
            },
            {
              title: "Real-world case studies",
              description:
                "We help companies reduce cycle times, improve conversion and make revenue operations more dependable.",
            },
            {
              title: "Aligned partner ecosystem",
              description:
                "We work with CRM, automation and infrastructure partners to deliver integrated solutions without adding vendor complexity.",
            },
          ].map((item) => (
            <div
              key={item.title}
              data-reveal
              className="rounded-[2rem] border border-white/10 bg-[#111827]/80 p-8 text-gray-300 shadow-[0_24px_80px_-55px_rgba(255,255,255,0.12)]"
            >
              <p className="text-sm uppercase tracking-[0.25em] text-[#C8A66A]">{item.title}</p>
              <p className="mt-4 text-sm leading-7">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
