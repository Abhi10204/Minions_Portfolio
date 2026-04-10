import { useEffect, useRef, useState } from "react";
import { Clapperboard, User, Zap, Clock, Globe } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  { icon: Clapperboard, text: "Cinematic Quality Videos" },
  { icon: User, text: "On-Camera Talent (Anchor Included)" },
  { icon: Zap, text: "Strategy + Execution Together" },
  { icon: Clock, text: "Fast Delivery" },
  { icon: Globe, text: "Local + Pan India Reach" },
];

const WhyChooseSection = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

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
      className="px-6 md:px-12 lg:px-24 py-20 md:py-32 bg-[#0B0B0F]"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-[#33A0F3] text-xs tracking-[0.3em] uppercase mb-4">
            Why Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Why Choose{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6866F2] to-[#33A0F3]">
              Minions?
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-5">
          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -80 }}
                animate={
                  visible
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -80 }
                }
                transition={{
                  duration: 0.5,
                  delay: index * 0.15, // stagger effect
                }}
                className="flex items-center gap-5 px-6 py-5 rounded-2xl border border-white/5 transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(20,20,30,0.9), rgba(10,15,30,0.9))",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0 30px rgba(104,102,242,0.12)";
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
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #6866F2, #33A0F3)",
                  }}
                >
                  <Icon size={20} className="text-white" />
                </div>

                {/* Text */}
                <p className="text-gray-300 text-base font-medium">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseSection;