import { CalendarDays, ExternalLink, Mail } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Framework", href: "#framework" },
  { label: "Solutions", href: "#solutions" },
  { label: "Why HARI AI", href: "#why-hari" },
  { label: "Contact", href: "#booking" },
];

const services = [
  "AI Voice Receptionist",
  "CRM Optimization",
  "Workflow Automation",
  "AI Infrastructure",
  "Revenue Operations",
];

const contactLinks = [
  {
    label: "mohit@hariaiconsulting.com",
    href: "mailto:mohit@hariaiconsulting.com",
    icon: Mail,
    external: false,
  },
  {
    label: "Calendly",
    href: "https://calendly.com/kumarmohit111555/30min",
    icon: CalendarDays,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohit-kumar-0a2657416?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: ExternalLink,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/hari_ai_solutions?igsh=NmowZnU1dXR3dm1l",
    icon: ExternalLink,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#070C17] px-6 pb-8 pt-16 text-white sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-10 xl:grid-cols-4">

          {/* BRAND */}
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A66A]">
              HARI AI SOLUTIONS
            </p>

            <p className="max-w-sm text-sm leading-7 text-gray-300">
              Modernizing business operations with AI infrastructure, CRM
              automation, and dependable execution.
            </p>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              AI systems built to support predictable growth.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A66A]">
              Navigation
            </p>

            <div className="mt-6 space-y-3">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-sm text-gray-300 transition duration-200 hover:text-[#C8A66A]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A66A]">
              Services
            </p>

            <div className="mt-6 space-y-3">
              {services.map((service) => (
                <p
                  key={service}
                  className="text-sm text-gray-300 transition duration-200 hover:text-white"
                >
                  {service}
                </p>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div id="contact" className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A66A]">
              Contact
            </p>

            <div className="space-y-3">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 text-sm text-gray-300 transition duration-200 hover:text-white"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-3xl bg-[#C8A66A]/10 text-[#C8A66A]">
                      <Icon className="h-4 w-4" />
                    </span>

                    <span className="break-all">
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="mt-12 border-t border-[#C8A66A]/10 pt-8">
          <div className="flex flex-col gap-4 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 HARI AI Solutions</p>

            <p>AI infrastructure for predictable growth.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}