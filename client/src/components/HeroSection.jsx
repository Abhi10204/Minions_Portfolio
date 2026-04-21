import { MessageCircle, Play, Rocket } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">

      {/* Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#6866F2]/10 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#33A0F3]/10 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Bottom Gradient Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[2px] bg-gradient-to-r from-[#6866F2] to-[#33A0F3]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center glass rounded-full px-5 py-2 mb-8 animate-fade-in">
          <span className="text-xs tracking-wider text-[#33A0F3] font-medium uppercase">
            CREATIVE AGENCY • BHOPAL & PAN INDIA
          </span>
        </div>

        {/* Heading */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in leading-tight"
          style={{ animationDelay: "0.2s" }}
        >
          We Make Brands{" "}
          <span className="inline-flex items-center gap-3 bg-clip-text text-transparent bg-gradient-to-r from-[#6866F2] to-[#33A0F3]">
            Go Viral
            <Rocket className="w-[1em] h-[1em] text-[#33A0F3]" />
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-[#735AF2] text-lg md:text-xl font-medium mb-4 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          Content. Creativity. Conversion.
        </p>

        {/* Description */}
        <p
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in leading-relaxed"
          style={{ animationDelay: "0.4s" }}
        >
          We help brands grow with high-quality videos, engaging content, and
          powerful social media strategies.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          {/* WhatsApp Button */}
<a
  href="https://wa.me/919479848556?text=Hi%20Minions!%20I%20want%20to%20discuss%20a%20project"
  target="_blank"
  rel="noopener noreferrer"
  className="flex w-full sm:w-auto items-center justify-center gap-3 px-8 py-5 mb-0 sm:mb-10 rounded-xl font-semibold text-sm text-white transition-all duration-300"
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
  <MessageCircle size={18} />
  Get Started on WhatsApp
</a>

          {/* Work Button */}
          <a
            href="#portfolio"
            className="flex w-full sm:w-auto items-center justify-center gap-3 px-8 py-5 mb-10 rounded-xl font-semibold text-sm text-white transition-all duration-300"
            style={{
              background: "#1A1B24",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#22232d")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#1A1B24")
            }
          >
            <Play size={18} className="text-[#33A0F3]" />
            View Our Work
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;