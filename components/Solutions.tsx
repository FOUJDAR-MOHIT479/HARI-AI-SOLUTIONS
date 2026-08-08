import { PhoneCall, Mail, Database, RotateCcw, BarChart3, TrendingUp } from "lucide-react";
import SectionHeader from "./solutions/SectionHeader";
import SolutionCard from "./solutions/SolutionCard";

  const solutions = [
    {
      title: "AI Voice Receptionist",
      description:
        "24/7 call answering, lead qualification and appointment booking. Designed to create dependable first contact and immediate next steps for every opportunity.",
      outcome: "Business outcome: Faster response",
      icon: PhoneCall,
      signature: true,
    },
    {
      title: "Never Let Qualified Leads Go Cold",
      description:
        "Qualified prospects lose interest without timely follow-up. Keep opportunities active with a reliable engagement cadence.",
      outcome: "BUSINESS OUTCOME:\nHIGHER CONVERSION",
      icon: Mail,
    },
    {
      title: "Increase Sales Visibility",
      description:
        "Disconnected pipelines hide progress. Bring all opportunities into one view so leadership can act with confidence.",
      outcome: "BUSINESS OUTCOME:\nBETTER VISIBILITY",
      icon: Database,
    },
    {
      title: "Workflow Automation",
      description: "Automate repetitive business operations across teams.",
      outcome: "BUSINESS OUTCOME:\nMORE PRODUCTIVITY",
      icon: RotateCcw,
    },
    {
      title: "Make Your Systems Work Together",
      description:
        "Siloed tools create blind spots. Connect operations, CRM and customer touchpoints into a unified business system.",
      outcome: "BUSINESS OUTCOME:\nUNIFIED OPERATIONS",
      icon: BarChart3,
    },
    {
      title: "Improve Revenue Predictability",
      description:
        "Growth stalls when processes are inconsistent. Align sales and delivery so revenue becomes more predictable.",
      outcome: "BUSINESS OUTCOME:\nSTRONGER MARGINS",
      icon: TrendingUp,
    },
  ];

  export default function Solutions() {
    return (
      <section className="bg-[#0B0F19] py-28 text-white" id="solutions" data-reveal>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            eyebrow="SOLUTIONS DESIGNED FOR MEASURABLE BUSINESS RESULTS"
            title="Integrated Systems That Make Performance Predictable."
            description={
              "We don't deploy isolated AI pilots. We build connected operations that improve conversion, efficiency and visibility."
            }
          />

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <div key={s.title} data-reveal>
                <SolutionCard
                  Icon={s.icon}
                  title={s.title}
                  description={s.description}
                  outcome={s.outcome}
                  signature={s.signature}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

