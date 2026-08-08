"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { id: "solutions", label: "Solutions" },
  { id: "framework", label: "Framework" },
  { id: "problems", label: "Challenges" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("solutions");

  useEffect(() => {
    const sections = navLinks
      .map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }))
      .filter(
        (item) => item.el !== null
      ) as { id: string; el: HTMLElement }[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach(({ el }) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#070C17]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[82px] max-w-[1400px] items-center justify-between px-6 sm:px-8 lg:px-10">
        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center">
          <img
            src="/hari-ai-logo.png"
            alt="HARI AI Solutions"
            className="h-12 w-auto object-contain"
          />
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 text-sm lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`tracking-[0.06em] transition ${
                activeSection === item.id
                  ? "text-[#C8A66A]"
                  : "text-white/70 hover:text-[#C8A66A]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="https://calendly.com/kumarmohit111555/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#C8A66A] px-6 py-3 text-sm font-semibold text-black transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
        >
          Book Strategy Call
        </a>
      </div>
    </header>
  );
}