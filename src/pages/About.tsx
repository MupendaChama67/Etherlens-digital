import { motion } from "motion/react";
import { LiquidEther } from "../components/LiquidEther";

export function About() {
  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] pt-40 pb-20 px-6 md:px-12 flex items-center justify-center">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="aspect-[4/5] rounded-sm overflow-hidden relative bg-zinc-100"
        >
          <img
            src="https://picsum.photos/seed/photographer/800/1000"
            alt="Photographer"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="space-y-10"
        >
          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.3em] text-black/40 font-medium">
              The Artist
            </span>
            <h1 className="text-5xl md:text-7xl font-serif italic tracking-tight">
              Mupenda chama
            </h1>
          </div>

          <div className="space-y-8 text-lg font-serif italic text-black/60 leading-relaxed">
            <p>
              I am a visual artist exploring the intersection of light,
              motion, and emotion. EtherLens is my digital canvas—a place where
              fleeting moments are immortalized in vibrant hues and stark
              contrasts.
            </p>
            <p>
              My work draws heavily from the fluid dynamics of nature and the
              neon-drenched aesthetics of modern urban life. I believe that
              every photograph should feel like a living, breathing entity.
            </p>
            <p>
              Based in the space between reality and imagination. Available for
              commissions, collaborations, and creative explorations worldwide.
            </p>
          </div>

          <div className="pt-8">
            <div className="w-12 h-[1px] bg-black/10" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
