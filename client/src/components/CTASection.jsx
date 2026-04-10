import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Send } from "lucide-react";

const CTASection = () => {
  const [form, setForm] = useState({
    name: "",
    business: "",
    requirement: "",
  });

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = encodeURIComponent(
      `Hi Minions! I'm ${form.name} from ${form.business}. I need: ${form.requirement}`
    );

    window.open(
      `https://wa.me/919999999999?text=${message}`,
      "_blank"
    );
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="px-6 md:px-12 lg:px-24 py-20 md:py-32 bg-[#0B0B0F]"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Grow Your Brand{" "}
            <span className="bg-gradient-to-r from-[#6866F2] to-[#33A0F3] bg-clip-text text-transparent">
              🚀
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Ready to create content that converts? Let’s talk.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl border border-white/5 text-center flex flex-col justify-center"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,20,30,0.9), rgba(10,15,30,0.9))",
            }}
          >
            <div
              className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, #6866F2, #33A0F3)",
              }}
            >
              <MessageCircle size={26} className="text-white" />
            </div>

            <h3 className="text-2xl font-semibold text-white mb-3">
              Quick Connect
            </h3>

            <p className="text-gray-400 text-sm mb-6">
              Get a response within minutes
            </p>

            <a
              href="https://wa.me/919999999999?text=Hi%20Minions!"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-xl text-sm font-semibold text-white transition-all duration-300"
              style={{
                background:
                  "linear-gradient(135deg, #6866F2, #33A0F3)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.filter = "brightness(0.9)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.filter = "brightness(1)")
              }
            >
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl border border-white/5 space-y-4"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,20,30,0.9), rgba(10,15,30,0.9))",
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-500 bg-[#14151C] border border-white/10 focus:outline-none focus:border-[#6866F2]"
            />

            <input
              type="text"
              placeholder="Your Business / Brand"
              required
              value={form.business}
              onChange={(e) =>
                setForm({ ...form, business: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-500 bg-[#14151C] border border-white/10 focus:outline-none focus:border-[#6866F2]"
            />

            <textarea
              placeholder="What do you need?"
              required
              rows={3}
              value={form.requirement}
              onChange={(e) =>
                setForm({ ...form, requirement: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-500 bg-[#14151C] border border-white/10 focus:outline-none focus:border-[#6866F2] resize-none"
            />

            <button
              type="submit"
              className="w-full py-4 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300"
              style={{
                background:
                  "linear-gradient(135deg, #6866F2, #33A0F3)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.filter = "brightness(0.9)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.filter = "brightness(1)")
              }
            >
              <Send size={16} />
              Send via WhatsApp
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default CTASection;