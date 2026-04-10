import { Film, Scissors, Mic } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const roles = [
  {
    icon: Film,
    title: "Cinematography & Production",
    description:
      "Cinematic visuals that capture attention and tell your brand's story in the most compelling way.",
  },
  {
    icon: Scissors,
    title: "Editing & Post-Production",
    description:
      "Precision editing, color grading, and motion graphics that transform raw footage into viral content.",
  },
  {
    icon: Mic,
    title: "Anchor + Content Face + Strategy",
    description:
      "On-camera talent and social media strategy that builds trust and drives real engagement.",
  },
];

const AboutSection = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="px-6 md:px-12 lg:px-24 py-20 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#6866F2]/10 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-[#33A0F3] text-xs tracking-[0.3em] uppercase mb-4">
            Who We Are
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6866F2] to-[#33A0F3]">
              Minions
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We are Minions — a creative squad combining cinematic visuals,
            engaging storytelling, and social media strategy to make your brand
            unforgettable.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role, index) => {
            const Icon = role.icon;

            return (
              <div
                key={role.title}
                className={`rounded-2xl p-8 border border-white/5 backdrop-blur-md transition-all duration-700 ${
                  visible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{
                  background: "#1A1B24",
                  transitionDelay: `${index * 150}ms`,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#22232d")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#1A1B24")
                }
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{
                    background: "rgba(104,102,242,0.1)",
                  }}
                >
                  <Icon className="text-[#33A0F3]" size={24} />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {role.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {role.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;