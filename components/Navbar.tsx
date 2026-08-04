export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0B0F19]/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#C8A66A] flex items-center justify-center font-bold text-black">
            HA
          </div>

          <div>
            <h1 className="font-bold tracking-wide text-lg">
              HARI AI SOLUTIONS
            </h1>
            <p className="text-xs text-gray-400">
              AI Infrastructure & Revenue Operations
            </p>
          </div>
        </div>

        <nav className="hidden lg:flex gap-10 text-sm">
          <a href="#solutions" className="hover:text-[#C8A66A] transition">
            Solutions
          </a>

          <a href="#framework" className="hover:text-[#C8A66A] transition">
            Framework
          </a>

          <a href="#about" className="hover:text-[#C8A66A] transition">
            About
          </a>

          <a href="#contact" className="hover:text-[#C8A66A] transition">
            Contact
          </a>
        </nav>

        <a
          href="https://calendly.com/kumarmohit111555/30min"
          target="_blank"
          className="bg-[#C8A66A] text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Book Strategy Call
        </a>
      </div>
    </header>
  );
}