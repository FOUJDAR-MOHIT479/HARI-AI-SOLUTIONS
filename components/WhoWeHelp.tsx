"use client";

import * as React from "react";
import {
  DollarSign,
  Factory,
  Gavel,
  HeartPulse,
  Home,
  Wrench,
} from "lucide-react";

const cards = [
  {
    icon: Home,
    industry: "REAL ESTATE",
    businessChallenge:
      "High-value buyer inquiries are delayed because calls, forms and follow-ups are handled across disconnected systems.",
    businessCost:
      "Slow response times reduce conversion rates and weaken trust with prospective buyers.",
    how:
      "We automate lead capture, qualification and appointment scheduling so every opportunity receives immediate attention.",
    outcome: "Higher Conversion",
  },
  {
    icon: DollarSign,
    industry: "FINANCIAL SERVICES",
    businessChallenge:
      "Loan approvals, client onboarding and fee reconciliation are slowed by manual review and fragmented data sources.",
    businessCost:
      "Longer processing times reduce client satisfaction and increase operational cost per account.",
    how:
      "We centralize intake, automate review workflows and keep financial processes moving with consistent handoffs.",
    outcome: "Faster Decisions",
  },
  {
    icon: HeartPulse,
    industry: "HEALTHCARE",
    businessChallenge:
      "Patient intake and scheduling depend on manual triage and inconsistent communication across care teams.",
    businessCost:
      "Long wait times and appointment gaps reduce patient satisfaction and strain clinical resources.",
    how:
      "We standardize intake, automate follow-up and keep every patient engagement on schedule across the care team.",
    outcome: "Improved Experience",
  },
  {
    icon: Gavel,
    industry: "LEGAL & PROFESSIONAL SERVICES",
    businessChallenge:
      "Client meetings, briefs and project handoffs are tracked across disconnected systems and spreadsheets.",
    businessCost:
      "Inconsistent service delivery increases risk and weakens client retention for high-value accounts.",
    how:
      "We align intake, task routing and delivery checkpoints so every matter advances with predictability.",
    outcome: "More Qualified Leads",
  },
  {
    icon: Factory,
    industry: "MANUFACTURING",
    businessChallenge:
      "Production, inventory and operational data remain disconnected across multiple systems and teams.",
    businessCost:
      "Manual coordination slows decision-making, increases waste and limits operational efficiency.",
    how:
      "We connect operational systems, automate workflows and provide real-time visibility across production.",
    outcome: "Greater Efficiency",
  },
  {
    icon: Wrench,
    industry: "HOME SERVICES",
    businessChallenge:
      "Customer calls, quote requests and service bookings are missed during busy periods or after hours.",
    businessCost:
      "Lost jobs, delayed responses and inconsistent follow-up reduce revenue and customer satisfaction.",
    how:
      "We deploy AI voice reception, automated scheduling and intelligent follow-up to capture every opportunity.",
    outcome: "More Booked Jobs",
  },
];

const IconCircle = ({
  Icon,
}: {
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}) => (
  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D7B06A]/45 bg-[#111722] text-[#D7B06A]">
    <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
  </div>
);

export default function WhoWeHelp() {
  return (
    <section
      id="who-we-help"
      className="relative overflow-hidden bg-[#070C17] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-[780px]" data-reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.3em] text-[#D7B06A]">
            WHO WE HELP
          </p>

          <h2 className="mt-5 text-[42px] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-[48px]">
            For leaders who need reliable growth.
          </h2>

          <p className="mt-6 max-w-[720px] text-[18px] leading-8 text-[#B3BAC7]">
            We build AI-enabled operating systems that eliminate revenue
            leakage, automate repetitive work, and create predictable
            business growth across every department.
          </p>
        </div>

        {/* Industry Cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <article
                key={card.industry}
                data-reveal
                className={`group flex min-h-[740px] flex-col rounded-[24px] border bg-[#171C26] p-8 shadow-[0_16px_36px_-28px_rgba(0,0,0,0.6)] transition duration-300 ease-out hover:-translate-y-0.5 hover:border-[rgba(255,255,255,0.16)] hover:shadow-[0_20px_48px_-32px_rgba(0,0,0,0.6)] ${
                  index === 1
                    ? "border-[#D7B06A]/55"
                    : "border-[rgba(255,255,255,0.08)]"
                }`}
              >
                {/* Card Header */}
                <div className="flex min-h-[56px] items-center justify-between gap-4">
                  <IconCircle Icon={Icon} />

                  <span className="max-w-[65%] rounded-full bg-[#1B2330] px-4 py-[7px] text-center text-[11px] font-medium uppercase tracking-[0.17em] text-white/80">
                    {card.industry}
                  </span>
                </div>

                {/* Card Content */}
                <div className="mt-8 flex flex-1 flex-col">
                  {/* Business Challenge */}
                  <div className="min-h-[175px]">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#D7B06A]">
                      BUSINESS CHALLENGE
                    </p>

                    <p className="mt-3 max-w-[430px] text-[16px] leading-[1.8] text-gray-300">
                      {card.businessChallenge}
                    </p>
                  </div>

                  {/* Business Cost */}
                  <div className="min-h-[145px]">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#D7B06A]">
                      BUSINESS COST
                    </p>

                    <p className="mt-3 max-w-[430px] text-[16px] leading-[1.8] text-gray-300">
                      {card.businessCost}
                    </p>
                  </div>

                  {/* How HARI AI Solves It */}
                  <div className="min-h-[170px] rounded-[18px] border border-[rgba(255,255,255,0.06)] bg-[#1C2431] p-5">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#D7B06A]">
                      HOW HARI AI SOLVES IT
                    </p>

                    <p className="mt-3 text-[16px] leading-[1.8] text-gray-300">
                      {card.how}
                    </p>
                  </div>

                  {/* Expected Outcome */}
                  <div className="mt-auto pt-10">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#D7B06A]">
                      EXPECTED BUSINESS OUTCOME
                    </p>

                    <p className="mt-3 max-w-[400px] text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
                      {card.outcome}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}