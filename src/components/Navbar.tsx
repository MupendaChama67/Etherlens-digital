import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { twMerge } from "tailwind-merge";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav
        className={twMerge(
          "fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center transition-all duration-500",
          isScrolled ? "bg-white/80 backdrop-blur-md py-4 border-b border-black/5" : "bg-transparent",
        )}
      >
        <Link to="/" className="text-2xl font-serif italic tracking-tight text-black group">
          EtherLens
          <span className="block h-[1px] w-0 bg-black transition-all duration-500 group-hover:w-full" />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-12 text-[11px] font-medium tracking-[0.3em] uppercase">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <li key={link.path} className="relative group">
                <Link
                  to={link.path}
                  className={twMerge(
                    "transition-colors duration-500",
                    isActive ? "text-black" : "text-black/40 group-hover:text-black",
                  )}
                >
                  {link.name}
                </Link>
                <motion.div
                  className={twMerge(
                    "absolute -bottom-1 left-0 right-0 h-[1px] bg-black origin-left transition-transform duration-500",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-black p-2"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-[#fcfcfc] flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-8 right-8 text-black p-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>

            <ul className="space-y-8 text-center">
              {links.map((link, i) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-4xl md:text-6xl font-serif italic text-black hover:text-black/40 transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
