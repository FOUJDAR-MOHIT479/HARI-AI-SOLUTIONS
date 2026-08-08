import { ArrowRight, CircleDollarSign, Search, Sparkles, Wrench } from "lucide-react";

const steps = [
  {
    title: "Discover",
    description:
      "Map how leads, CRM and operations flow today to locate where revenue leaks occur.",
    icon: Search,
  },
  {
    title: "Diagnose",
    description:
      "Identify the process, system and handoff gaps that slow conversion and increase cost.",
    icon: Wrench,
  },
  {
    title: "Design",
    description:
      "Create a scalable operational blueprint that connects voice, CRM, automation and reporting.",
    icon: Sparkles,
  },
  {
    title: "Deploy",
    description:
      "Turn the blueprint into reliable systems that your team can operate and sustain.",
    icon: CircleDollarSign,
  },
  {
    title: "Optimize",
    description:
      "Measure performance and refine automation to improve efficiency, conversion and margins.",
    icon: ArrowRight,
  },
];

export default function HariFramework() {
  return (
    <section className="bg-[#0B0F19] py-24 text-white" id="framework" data-reveal>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C8A66A]">
            Our Approach
          </p>
          <h2 className="mt-5 text-5xl font-bold leading-tight tracking-tight">
            The HARI Framework™ for Operational Infrastructure
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            A disciplined process for modernizing execution, reducing risk, and scaling trusted operations.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                data-reveal
                className="group flex h-full flex-col justify-between rounded-[2rem] border border-white/10 bg-white/5 p-8 transition duration-300 ease-out hover:-translate-y-2 hover:border-[#C8A66A]/40 hover:bg-white/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C8A66A]/10 text-[#C8A66A] transition duration-300 group-hover:bg-[#C8A66A] group-hover:text-black">
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gray-300">
                      Step {index + 1}
                    </div>
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-gray-300">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
