import { useState, useEffect } from "react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "All",
  "Our Anchor",
  "Events & Live Coverage",
  "Food & Hospitality",
  "Product & Commercial",
  "Podcast",
];

const portfolioItems = [ {
    id: 1,
    title: "Marathon",
    category: "Events & Live Coverage",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776636113/GenRun_IKCA_-Highlight_1_rldewr.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/image/upload/q_auto/f_auto/v1776808322/Screenshot_2026-04-22_032034_vq8ble.png",
  },
  {
    id: 2,
    title: "Agaaz Band (Sufi Night)",
    category: "Events & Live Coverage",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776635446/Sufi-Reel_Highlight_Final_utf1tm.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776635446/Sufi-Reel_Highlight_Final_utf1tm.jpg",
  },
  {
    id: 3,
    title: "SBI Life",
    category: "Our Anchor",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776633076/SpellBee-copy_pks1vr.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/image/upload/q_auto/f_auto/v1776809263/Screenshot_2026-04-22_033718_vhhlwj.png",
  },
  {
    id: 4,
    title: "Yellow Cubs Cristmas Carnival",
    category: "Our Anchor",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776636104/YellowCubCarnival_NewMarket_-copy_1_ldjm3j.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/image/upload/q_auto/f_auto/v1776809400/Screenshot_2026-04-22_033938_wfrxbo.png",
  },
  {
    id: 5,
    title: "Garden Restaurant (Food)",
    category: "Food & Hospitality",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776632976/Heliconia_Food_-copy_sx2tie.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776632976/Heliconia_Food_-copy_sx2tie.jpg",
  },
  {
    id: 6,
    title: "Studio XO",
    category: "Food & Hospitality",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776632946/StudioXO_ixgstd.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/image/upload/q_auto/f_auto/v1776809478/Screenshot_2026-04-22_034056_zd291l.png",
  },
  {
    id: 7,
    title: "Crystal Rakhi",
    category: "Product & Commercial",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776632889/ProductReel_prbeor.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776632889/ProductReel_prbeor.jpg",
  },
  {
    id: 8,
    title: "Kebab Villa",
    category: "Food & Hospitality",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776632844/KebabVilla-_2_vj2kqj.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776632844/KebabVilla-_2_vj2kqj.jpg",
  },
  {
    id: 9,
    title: "Saree (inspired/trend reel)",
    category: "Podcast",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776632802/Podcast-Cut_tdmxdw.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/image/upload/q_auto/f_auto/v1776809926/Screenshot_2026-04-22_034817_erpug5.png",
  },
  {
    id: 10,
    title: "Garden Restaurant (Ambience)",
    category: "Food & Hospitality",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776633097/Heliconia_2.0_-_Reel_Finall_z4f0hg.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/image/upload/q_auto/f_auto/v1776808647/Screenshot_2026-04-22_032705_wpuu3d.png",
  },
  {
    id: 11,
    title: "Wedding Caterer",
    category: "Food & Hospitality",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776633129/WeddingReel_finall_nkx3gq.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/image/upload/q_auto/f_auto/v1776808436/Screenshot_2026-04-22_032305_dniqw0.png",
  },
  {
    id: 12,
    title: "Jamming Carnival",
    category: "Our Anchor",
    video:
      "https://res.cloudinary.com/dgcoszydj/video/upload/q_auto/f_auto/v1776633049/Jamming-Carnival_Reel_-copy_nddyob.mp4",
    thumbnail:
      "https://res.cloudinary.com/dgcoszydj/image/upload/q_auto/f_auto/v1776810039/Screenshot_2026-04-22_035012_w4afyc.png",
  },];

const PortfolioSection = () => {
  const [active, setActive] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(6);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(window.innerWidth < 768 ? 3 : 6);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filtered =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((i) => i.category === active);

  // ✅ FIXED LOGIC
  const visibleItems =
    itemsPerView === 6
      ? filtered
      : filtered.slice(startIndex, startIndex + itemsPerView);

  const nextSlide = () => {
    if (startIndex + itemsPerView < filtered.length) {
      setStartIndex(startIndex + itemsPerView);
    }
  };

  const prevSlide = () => {
    if (startIndex - itemsPerView >= 0) {
      setStartIndex(startIndex - itemsPerView);
    }
  };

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
              onClick={() => {
                setActive(cat);
                setStartIndex(0);
              }}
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

        {/* Grid Wrapper */}
        <div className="relative">

          {/* ✅ Mobile Arrows (only mobile) */}
          {itemsPerView === 3 && (
            <>
              <button
                onClick={prevSlide}
                disabled={startIndex === 0}
                className="md:hidden absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white disabled:opacity-30"
              >
                <ChevronLeft />
              </button>

              <button
                onClick={nextSlide}
                disabled={startIndex + itemsPerView >= filtered.length}
                className="md:hidden absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white disabled:opacity-30"
              >
                <ChevronRight />
              </button>
            </>
          )}

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {visibleItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedVideo(item.video)}
                  className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
                    <div className="w-14 h-14 rounded-full border border-white flex items-center justify-center mb-3">
                      <Play className="text-white ml-1" size={20} />
                    </div>

                    <h4 className="text-white text-lg font-semibold text-center px-2">
                      {item.title}
                    </h4>

                    <p className="text-gray-300 text-xs uppercase mt-1">
                      {item.category}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="w-[90%] md:w-[70%] aspect-video">
                <video
                  src={selectedVideo}
                  controls
                  autoPlay
                  className="w-full h-full rounded-lg"
                />
              </div>

              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-5 right-5 text-white text-2xl"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default PortfolioSection;

