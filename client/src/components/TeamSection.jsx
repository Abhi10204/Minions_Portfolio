import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Film, Mic} from "lucide-react";

const team = [
    {
    name: "Harshita",
    role: "Anchor & Strategist",
    tagline: "The face & brain behind brands",
    icon: Mic,
  },
  {
    name: "Atul",
    role: "Cinematographer",
    tagline: "Visuals that move you",
    icon: Camera,
  },
  {
    name: "Abhijeet",
    role: "Video Editor",
    tagline: "Every frame tells a story",
    icon: Film,
  },
  
];

const TeamSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="team"
      ref={ref}
      className="px-6 md:px-12 lg:px-24 py-20 md:py-32 bg-[#0B0B0F]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#33A0F3] text-xs tracking-[0.3em] uppercase mb-4">
            The Squad
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Meet the{" "}
            <span className="bg-gradient-to-r from-[#6866F2] to-[#33A0F3] bg-clip-text text-transparent">
              Team
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => {
            const Icon = member.icon;

            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative p-8 rounded-2xl border border-white/5 text-center transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,20,30,0.9), rgba(10,15,30,0.9))",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0 40px rgba(104,102,242,0.15)";
                  e.currentTarget.style.borderColor =
                    "rgba(104,102,242,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor =
                    "rgba(255,255,255,0.05)";
                }}
              >
                {/* Icon */}
                <div
                  className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #6866F2, #33A0F3)",
                  }}
                >
                  <Icon size={32} className="text-white" />
                </div>

                {/* Name */}
                <h3 className="text-2xl font-semibold text-white mb-1">
                  {member.name}
                </h3>

                {/* Role */}
                <p className="text-[#33A0F3] text-xs tracking-[0.2em] uppercase mb-3">
                  {member.role}
                </p>

                {/* Tagline */}
                <p className="text-gray-400 text-sm italic mb-5">
                  "{member.tagline}"
                </p>

                
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default TeamSection;