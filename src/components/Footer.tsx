import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="py-20 px-6 md:px-12 border-t border-black/5 bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-4 text-center md:text-left">
          <h3 className="text-2xl font-serif italic tracking-tighter">EtherLens</h3>
          <p className="text-[10px] uppercase tracking-[0.3em] text-black/30">
            &copy; {new Date().getFullYear()} &mdash; All Rights Reserved
          </p>
        </div>
        
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/60 font-medium">
            Made and designed by <span className="text-black font-bold">Mupenda chama</span>
          </p>
        </div>

        <div className="flex space-x-8 text-[10px] uppercase tracking-widest font-bold">
          <a href="#" className="hover:text-black/40 transition-colors">Instagram</a>
          <a href="#" className="hover:text-black/40 transition-colors">Twitter</a>
          <a href="#" className="hover:text-black/40 transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
