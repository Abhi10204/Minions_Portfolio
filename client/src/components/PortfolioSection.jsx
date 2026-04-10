import { useState } from "react";
import { Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Reels", "Ads", "Brand Shoots"];

const portfolioItems = [
  { id: 1, title: "Brand Launch Reel", category: "Reels" },
  { id: 2, title: "Product Ad Film", category: "Ads" },
  { id: 3, title: "Fashion Brand Shoot", category: "Brand Shoots" },
  { id: 4, title: "Restaurant Promo Reel", category: "Reels" },
  { id: 5, title: "E-commerce Ad", category: "Ads" },
  { id: 6, title: "Lifestyle Brand Shoot", category: "Brand Shoots" },
];

const PortfolioSection = () => {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((i) => i.category === active);

  return (
    <section
      id="portfolio"
      className="px-6 md:px-12 lg:px-24 py-20 md:py-32 bg-background"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#33A0F3] text-xs tracking-[0.3em] uppercase mb-4">
            Our Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6866F2] to-[#33A0F3]">
              Portfolio
            </span>
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-5 py-2 rounded-full text-sm transition-all duration-300"
              style={{
                background:
                  active === cat
                    ? "linear-gradient(135deg, #6866F2, #33A0F3)"
                    : "#1A1B24",
                color: active === cat ? "#ffffff" : "#9ca3af",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group"
                style={{ background: "#1A1B24" }}
              >
                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:scale-105">

                  {/* Play Button */}
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 border border-[#33A0F3]">
                    <Play className="text-[#33A0F3] ml-1" size={22} />
                  </div>

                  {/* Title */}
                  <h4 className="text-gray-300 group-hover:text-white text-lg font-semibold transition-colors duration-300">
                    {item.title}
                  </h4>

                  {/* Category */}
                  <p className="text-[#33A0F3] group-hover:text-white text-xs mt-1 tracking-wider uppercase transition-colors duration-300">
                    {item.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;