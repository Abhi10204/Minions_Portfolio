import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Sun, Move, Aperture } from "lucide-react";
import equipmentImg from "../assets/equipment.jpg";

const gear = [
  {
    icon: Camera,
    title: "Camera",
    items: ["High-quality DSLR/Mirrorless Camera"],
  },
  {
    icon: Sun,
    title: "Lighting",
    items: ["Professional LED Light Setup"],
  },
  {
    icon: Move,
    title: "Stabilization",
    items: ["Mobile Gimbal for Smooth Shots"],
  },
  {
    icon: Aperture,
    title: "Support Gear",
    items: ["2x Tripods for Stable Shooting"],
  },
];

const EquipmentSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="equipment"
      ref={ref}
      className="py-20 px-6 md:px-12 lg:px-24 bg-[#0B0B0F] text-white"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#33A0F3] text-xs tracking-[0.3em] uppercase mb-4">
            Our Gear
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Professional{" "}
            <span className="bg-gradient-to-r from-[#6866F2] to-[#33A0F3] bg-clip-text text-transparent">
              Equipment
            </span>
          </h2>

          <p className="text-gray-400 mb-10 leading-relaxed max-w-md">
            We use reliable and professional equipment to ensure smooth,
            high-quality video production — delivering cinematic results
            for every project.
          </p>

          {/* Gear List */}
          <div className="grid grid-cols-2 gap-6">
            {gear.map((g, i) => {
              const Icon = g.icon;

              return (
                <motion.div
                  key={g.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-[#33A0F3] mb-2" />

                  <h4 className="font-semibold text-sm mb-1 text-white">
                    {g.title}
                  </h4>

                  {g.items.map((item, index) => (
                    <p key={index} className="text-xs text-gray-400">
                      {item}
                    </p>
                  ))}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <img
            src={equipmentImg}
            alt="Equipment"
            className="w-full object-cover aspect-[4/3] rounded-xl"
          />

          {/* Soft Border Accent */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border border-[#6866F2]/30 rounded-lg" />
        </motion.div>

      </div>
    </section>
  );
};

export default EquipmentSection;