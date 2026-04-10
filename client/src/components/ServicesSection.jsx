import { Share2, Video, Megaphone, BarChart3 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: Share2,
    title: "Social Media Management",
    description:
      "Complete social media strategy, content calendar, and daily management that grows your audience organically.",
  },
  {
    icon: Video,
    title: "Reel & Video Production",
    description:
      "High-quality reels, ads, and brand shoots with cinematic quality that stops the scroll.",
  },
  {
    icon: Megaphone,
    title: "Brand Promotion",
    description:
      "Influencer-style brand promotion that feels authentic and drives real engagement with your target audience.",
  },
  {
    icon: BarChart3,
    title: "Content Strategy",
    description:
      "Data-driven content strategies designed to convert followers into customers and maximize ROI.",
  },
];

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="px-6 md:px-12 lg:px-24 py-20 md:py-32 bg-[#0B0C12] relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#33A0F3]/10 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-[#33A0F3] text-xs tracking-[0.3em] uppercase mb-4">
            What We Do
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6866F2] to-[#33A0F3]">
              Services
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
  key={service.title}
  className={`relative p-8 rounded-2xl border border-white/5 backdrop-blur-md transition-all duration-500 ${
    visible
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-10"
  }`}
  style={{
    background: "#1A1B24",
    transitionDelay: `${index * 150}ms`,
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "#1E1F2A";
    e.currentTarget.style.boxShadow =
      "0 0 40px rgba(104,102,242,0.15), 0 0 80px rgba(51,160,243,0.1)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "#1A1B24";
    e.currentTarget.style.boxShadow = "none";
  }}
>
                <div className="flex items-start gap-5">

                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(104,102,242,0.15), rgba(51,160,243,0.15))",
                    }}
                  >
                    <Icon className="text-[#33A0F3]" size={22} />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {service.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;