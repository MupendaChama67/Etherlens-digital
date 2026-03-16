import { motion, useScroll, useTransform } from "motion/react";
import { LiquidEther } from "../components/LiquidEther";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  const featuredSeries = [
    {
      id: "ethereal-currents",
      title: "Ethereal Currents",
      description: "A study of fluid dynamics and light refraction.",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "urban-echoes",
      title: "Urban Echoes",
      description: "Capturing the rhythmic pulse of the city at night.",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#fcfcfc]"
      ref={containerRef}
    >
      {/* Fullscreen Hero */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <LiquidEther className="w-full h-full opacity-40 grayscale" interactive={true} />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <span className="text-[11px] uppercase tracking-[0.5em] text-black/40 font-medium block">
              Digital Exhibition 2026
            </span>
            <h1 className="text-7xl md:text-[10rem] font-serif italic tracking-tighter leading-[0.85] text-black">
              Ether<span className="text-black/10">Lens</span>
            </h1>
            <p className="text-lg md:text-2xl font-serif italic text-black/60 max-w-2xl mx-auto pt-8">
              Where light transcends form and motion becomes memory.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-black/30">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-black/10 relative overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-black"
            />
          </div>
        </motion.div>
      </section>

      {/* Editorial Content Block */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-serif italic leading-tight">
              The Art of <br />
              <span className="text-black/30">Fleeting Moments</span>
            </h2>
            <p className="text-lg text-black/60 font-serif italic leading-relaxed">
              In the digital age, photography is no longer just about capturing a scene. It's about sculpting light and manipulating time to reveal the hidden rhythms of our existence.
            </p>
            <Link 
              to="/about" 
              className="inline-flex items-center space-x-4 text-[11px] uppercase tracking-widest font-bold group"
            >
              <span>Learn More</span>
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-[4/5] bg-zinc-100 overflow-hidden rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80" 
              alt="Artistic shot" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Featured Series */}
      <section className="py-32 bg-black text-white">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <header className="mb-20 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.3em] text-white/40">Curated Series</span>
            <h2 className="text-5xl md:text-7xl font-serif italic">Featured Works</h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {featuredSeries.map((series, i) => (
              <motion.div
                key={series.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <Link to={`/series/${series.id}`}>
                  <div className="aspect-[16/10] overflow-hidden mb-8 bg-zinc-900">
                    <img 
                      src={series.image} 
                      alt={series.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="space-y-2">
                      <h3 className="text-3xl font-serif italic">{series.title}</h3>
                      <p className="text-white/40 font-serif italic">{series.description}</p>
                    </div>
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-40 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <h2 className="text-5xl md:text-8xl font-serif italic tracking-tight">
            Ready to see <br />
            <span className="text-black/20">the full collection?</span>
          </h2>
          <Link 
            to="/gallery" 
            className="inline-block px-12 py-5 bg-black text-white rounded-full text-[12px] uppercase tracking-widest font-bold hover:bg-zinc-800 transition-all duration-500"
          >
            Explore Gallery
          </Link>
        </motion.div>
      </section>
    </motion.div>
  );
}
