import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LiquidEther } from "../components/LiquidEther";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

const IMAGES = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80",
    description: "Neon lights reflecting in a puddle at night in a cyberpunk city.",
    title: "Neon Reflection",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1496661415325-ef852f9e8e7c?auto=format&fit=crop&w=1200&q=80",
    description: "Abstract long exposure of car lights moving fast on a highway.",
    title: "Velocity",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    description: "A moody portrait of a person illuminated by soft purple and blue light.",
    title: "Luminous Soul",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    description: "Modern architecture with sharp angles and glass reflecting the sky.",
    title: "Glass Geometry",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    description: "A misty forest at dawn with rays of light piercing through the trees.",
    title: "Morning Mist",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1495197359483-d092478c170a?auto=format&fit=crop&w=800&q=80",
    description: "Macro shot of a water drop on a leaf reflecting the surrounding colors.",
    title: "Liquid Lens",
  },
  {
    id: "7",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    description: "A majestic mountain range at sunset with clouds rolling over the peaks.",
    title: "Summit Glow",
  },
  {
    id: "8",
    url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80",
    description: "A minimalist shot of a single palm tree against a clear turquoise ocean.",
    title: "Solitude",
  },
  {
    id: "9",
    url: "https://images.unsplash.com/photo-1511316695145-497d9d5f1525?auto=format&fit=crop&w=800&q=80",
    description: "The intricate spiral patterns of a white staircase seen from a top-down perspective.",
    title: "Spiral Ascent",
  },
];

interface GalleryItemProps {
  key?: string | number;
  img: (typeof IMAGES)[0];
  index: number;
  onClick: () => void;
}

function GalleryItem({ img, index, onClick }: GalleryItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-zinc-100">
        <img
          src={img.url}
          alt={img.description}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100" />
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <span className="text-[10px] uppercase tracking-[0.3em] text-black/30 font-medium">
          {index + 1 < 10 ? `0${index + 1}` : index + 1} / {IMAGES.length}
        </span>
        <p className="text-lg font-serif italic text-black/80 leading-snug">
          {img.title}
        </p>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const nextImage = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % IMAGES.length);
    }
  };

  const prevImage = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + IMAGES.length) % IMAGES.length);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] pt-40 pb-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-32 text-center space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] uppercase tracking-[0.5em] text-black/40 block"
          >
            The Archive
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif italic tracking-tighter"
          >
            The Collection
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="w-24 h-[1px] bg-black/10 mx-auto"
          />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {IMAGES.map((img, index) => (
            <GalleryItem
              key={img.id}
              img={img}
              index={index}
              onClick={() => setSelectedIdx(index)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white flex items-center justify-center p-6 md:p-12"
          >
            <div className="absolute inset-0 z-0 opacity-10 grayscale">
              <LiquidEther interactive={false} className="w-full h-full" />
            </div>

            <button
              className="absolute top-8 right-8 z-10 text-black p-2 hover:rotate-90 transition-transform duration-500"
              onClick={() => setSelectedIdx(null)}
            >
              <X size={32} />
            </button>

            <div className="relative z-10 w-full h-full flex flex-col md:flex-row items-center justify-center gap-12">
              <button 
                className="hidden md:block text-black/20 hover:text-black transition-colors"
                onClick={prevImage}
              >
                <ChevronLeft size={48} />
              </button>

              <div className="relative max-w-4xl w-full h-full flex flex-col items-center justify-center space-y-8">
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="relative w-full h-[70vh] flex items-center justify-center"
                >
                  <img
                    src={IMAGES[selectedIdx].url}
                    alt={IMAGES[selectedIdx].description}
                    className="max-w-full max-h-full object-contain shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                <motion.div 
                  key={`caption-${selectedIdx}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center space-y-2"
                >
                  <h2 className="text-2xl md:text-4xl font-serif italic text-black">
                    {IMAGES[selectedIdx].title}
                  </h2>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-black/40">
                    Series {selectedIdx + 1} &mdash; {IMAGES[selectedIdx].description}
                  </p>
                </motion.div>
              </div>

              <button 
                className="hidden md:block text-black/20 hover:text-black transition-colors"
                onClick={nextImage}
              >
                <ChevronRight size={48} />
              </button>
            </div>

            {/* Mobile Navigation */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-12 md:hidden z-10">
              <button onClick={prevImage} className="text-black"><ChevronLeft size={32} /></button>
              <button onClick={nextImage} className="text-black"><ChevronRight size={32} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
