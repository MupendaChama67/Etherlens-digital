import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LiquidEther } from "../components/LiquidEther";

const SERIES_DATA: Record<string, any> = {
  "ethereal-currents": {
    title: "Ethereal Currents",
    description: "A study of fluid dynamics and light refraction. This series explores the invisible forces that shape our world, captured through high-speed photography and custom algorithmic filters.",
    images: [
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1579546673223-4e991ad44bff?auto=format&fit=crop&w=1200&q=80",
    ],
    year: "2026",
    location: "Digital Space",
  },
  "urban-echoes": {
    title: "Urban Echoes",
    description: "Capturing the rhythmic pulse of the city at night. A journey through the neon-drenched streets of modern metropolises, where every reflection tells a story of isolation and connection.",
    images: [
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80",
    ],
    year: "2025",
    location: "Tokyo / New York",
  },
};

export function Series() {
  const { id } = useParams();
  const series = id ? SERIES_DATA[id] : null;

  if (!series) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-serif italic">Series not found</h1>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] pt-40 pb-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <Link 
          to="/" 
          className="inline-flex items-center space-x-4 text-[11px] uppercase tracking-widest font-bold group mb-20"
        >
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-2" />
          <span>Back to Home</span>
        </Link>

        <header className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
          <div className="space-y-8">
            <span className="text-[11px] uppercase tracking-[0.3em] text-black/40 font-medium">
              Photography Series &mdash; {series.year}
            </span>
            <h1 className="text-6xl md:text-8xl font-serif italic tracking-tighter leading-none">
              {series.title}
            </h1>
          </div>
          <div className="flex flex-col justify-end space-y-8">
            <p className="text-xl font-serif italic text-black/60 leading-relaxed max-w-md">
              {series.description}
            </p>
            <div className="flex space-x-12 pt-4">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-black/30 mb-1">Location</span>
                <span className="text-sm font-medium">{series.location}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-black/30 mb-1">Exhibition</span>
                <span className="text-sm font-medium">EtherLens Digital</span>
              </div>
            </div>
          </div>
        </header>

        <div className="space-y-32">
          {series.images.map((url: string, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="w-full md:w-2/3 aspect-[4/5] md:aspect-auto md:h-[80vh] overflow-hidden bg-zinc-100">
                <img 
                  src={url} 
                  alt={`${series.title} - ${i + 1}`} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full md:w-1/3 space-y-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-black/30">Plate {i + 1}</span>
                <h3 className="text-2xl font-serif italic">Fragment of {series.title}</h3>
                <p className="text-black/50 font-serif italic leading-relaxed">
                  A detailed exploration of the textures and light patterns that define this particular moment in the series.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <footer className="mt-40 pt-20 border-t border-black/5 text-center">
          <Link 
            to="/gallery" 
            className="inline-flex items-center space-x-6 text-4xl md:text-6xl font-serif italic hover:text-black/40 transition-colors group"
          >
            <span>View Full Archive</span>
            <ArrowRight size={48} className="transition-transform duration-500 group-hover:translate-x-4" />
          </Link>
        </footer>
      </div>
    </motion.div>
  );
}
