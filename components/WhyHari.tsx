import { BarChart3, Compass, Layers, Repeat } from "lucide-react";

const features = [
  {
    label: "STRATEGY",
    title: "Business First",
    description:
      "Every automation begins with business objectives—not technology. We design systems that improve revenue, efficiency and customer experience.",
    icon: Compass,
  },
  {
    label: "SYSTEMS",
    title: "Connected Infrastructure",
    description:
      "Voice AI, CRM, automations, reporting and workflows work together as one integrated ecosystem instead of disconnected tools.",
    icon: Layers,
  },
  {
    label: "SCALABILITY",
    title: "Built To Grow",
    description:
      "Solutions are designed to evolve with your business so your operations continue improving as you scale.",
    icon: BarChart3,
  },
  {
    label: "OPTIMIZATION",
    title: "Continuous Improvement",
    description:
      "After deployment we continue refining processes using analytics, feedback and operational insights.",
    icon: Repeat,
  },
];

export default function WhyHari() {
  return (
    <section className="bg-[#090b12] py-24 text-white" id="why-hari" data-reveal>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A66A]">
            WHY HARI AI
          </p>
          <h2 className="mt-5 text-5xl font-bold leading-tight tracking-tight">
            Business Transformation.
            <br />
            Not Just AI Automation.
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Most AI agencies deploy tools. HARI AI builds the operational system behind growth.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-gray-400">
            We combine strategy, AI infrastructure, CRM, workflow automation and revenue operations into one connected system built for long-term growth.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                data-reveal
                className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_24px_80px_-55px_rgba(255,255,255,0.55)] transition duration-300 ease-out hover:-translate-y-1 hover:border-[#C8A66A]/30 hover:bg-white/10"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#C8A66A]/10 text-[#C8A66A] transition duration-300 group-hover:bg-[#C8A66A] group-hover:text-black">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.3em] text-gray-300">
                    {feature.label}
                  </span>
                </div>

                <div className="mt-8 flex-1">
                  <h3 className="text-2xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-gray-300">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div data-reveal className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-gray-300">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-400">
              Typical AI Agency
            </p>
            <div className="mt-6 space-y-4 text-sm leading-7">
              <p>• Sells individual AI tools</p>
              <p>• Limited CRM integration</p>
              <p>• Project ends after delivery</p>
              <p>• Multiple disconnected platforms</p>
            </div>
          </div>

          <div data-reveal className="rounded-[2rem] border border-[#C8A66A]/25 bg-white/5 p-8 shadow-[0_26px_90px_-60px_rgba(200,166,106,0.35)]">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C8A66A]">
              HARI AI
            </p>
            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-100">
              <p>• Designs complete business systems</p>
              <p>• AI + CRM + Operations</p>
              <p>• Long-term optimization</p>
              <p>• One connected infrastructure</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
