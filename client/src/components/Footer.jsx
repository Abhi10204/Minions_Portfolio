const Footer = () => {
  return (
    <footer className="px-6 py-10 bg-[#0B0B0F] border-t border-white/5">
      <div className="max-w-7xl mx-auto text-center flex flex-col items-center gap-3">

        {/* Logo */}
        <p className="text-lg font-bold tracking-wider bg-gradient-to-r from-[#6866F2] to-[#33A0F3] bg-clip-text text-transparent">
          MINIONS
        </p>

        {/* Copyright */}
        <p className="text-gray-400 text-sm">
          © 2026 Minions Creative Agency. All rights reserved.
        </p>

        {/* Location */}
        <p className="text-gray-500 text-xs tracking-wider">
          Bhopal & Pan India
        </p>

      </div>
    </footer>
  );
};

export default Footer;