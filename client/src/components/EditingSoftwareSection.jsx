import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Video, Sparkles, Layers, Scissors } from "lucide-react";
import editingImg from "../assets/editing.png"; // 👈 use generated image here

const software = [
  {
    icon: Video,
    title: "Adobe Premiere Pro",
    desc: "Professional Video Editing",
  },
  {
    icon: Sparkles,
    title: "After Effects",
    desc: "Motion Graphics & VFX",
  },
  {
    icon: Layers,
    title: "DaVinci Resolve",
    desc: "Color Grading & Finishing",
  },

];

const EditingSoftwareSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="software"
      ref={ref}
      className="py-20 px-6 md:px-12 lg:px-24 bg-[#0B0B0F] text-white"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src={editingImg}
            alt="Editing Setup"
            className="w-full object-cover aspect-[4/3] rounded-xl"
          />

          {/* Border Accent */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border border-[#6866F2]/30 rounded-lg" />
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-[#33A0F3] text-xs tracking-[0.3em] uppercase mb-4">
            Our Tools
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Editing{" "}
            <span className="bg-gradient-to-r from-[#6866F2] to-[#33A0F3] bg-clip-text text-transparent">
              Software
            </span>
          </h2>

          <p className="text-gray-400 mb-10 leading-relaxed max-w-md">
            We use industry-standard editing software to deliver high-quality,
            cinematic, and engaging content for every project.
          </p>

          {/* Software List */}
          <div className="flex flex-col gap-4">
            {software.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4 px-5 py-4 rounded-xl border border-white/5 transition-all duration-300"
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
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #6866F2, #33A0F3)",
                    }}
                  >
                    <Icon size={18} className="text-white" />
                  </div>

                  {/* Text */}
                  <div>
                    <p className="text-white text-sm font-semibold">
                      {item.title}
                    </p>
                    <p className="text-gray-400 text-xs">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default EditingSoftwareSection;