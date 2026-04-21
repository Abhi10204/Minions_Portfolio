import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full overflow-x-hidden z-50 transition-all duration-500 will-change-transform ${
        scrolled
          ? "backdrop-blur-xl bg-[#0B0C12]/70 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-[#6866F2] to-[#33A0F3]"
        >
          MINIONS
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-400 text-sm tracking-wider transition-colors duration-300 hover:text-[#33A0F3]"
            >
              {link.label}
            </a>
          ))}

          {/* CTA Button */}
          <a
            href="https://wa.me/919479848556?text=Hi%20Minions!%20I%20want%20to%20discuss%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #6866F2, #33A0F3)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.filter = "brightness(0.9)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.filter = "brightness(1)")
            }
          >
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden w-full overflow-x-hidden px-6 pb-6 pt-4 backdrop-blur-xl bg-[#0B0C12]/90 border-t border-white/5">

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-gray-400 text-sm tracking-wider transition-colors hover:text-[#33A0F3]"
            >
              {link.label}
            </a>
          ))}

          {/* Mobile CTA */}
          <a
            href="https://wa.me/919479848556?text=Hi%20Minions!%20I%20want%20to%20discuss%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="block mt-4 text-center px-5 py-3 rounded-lg text-sm font-semibold text-white"
            style={{
              background: "linear-gradient(135deg, #6866F2, #33A0F3)",
            }}
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;