import React, { useState } from "react";
import { motion } from "motion/react";
import { LiquidEther } from "../components/LiquidEther";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] pt-40 pb-20 px-6 md:px-12 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto space-y-16">
        <header className="text-center space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-black/40 font-medium">
            Get in Touch
          </span>
          <h1 className="text-5xl md:text-7xl font-serif italic tracking-tight">
            Contact
          </h1>
        </header>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-12"
        >
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 space-y-6"
            >
              <h2 className="text-3xl font-serif italic">
                Message Sent
              </h2>
              <p className="text-black/40 font-serif italic">
                Thank you for reaching out. I'll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-8 px-10 py-4 border border-black/10 rounded-full text-[12px] uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-500"
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <>
              <div className="space-y-4">
                <label
                  htmlFor="name"
                  className="text-[11px] font-medium text-black/40 uppercase tracking-widest"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-black/10 pb-4 focus:border-black focus:outline-none transition-colors text-lg font-serif italic"
                />
              </div>

              <div className="space-y-4">
                <label
                  htmlFor="email"
                  className="text-[11px] font-medium text-black/40 uppercase tracking-widest"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-black/10 pb-4 focus:border-black focus:outline-none transition-colors text-lg font-serif italic"
                />
              </div>

              <div className="space-y-4">
                <label
                  htmlFor="message"
                  className="text-[11px] font-medium text-black/40 uppercase tracking-widest"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-black/10 pb-4 focus:border-black focus:outline-none transition-colors text-lg font-serif italic resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-5 rounded-full bg-black text-white text-[12px] font-bold tracking-widest uppercase hover:bg-zinc-800 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </>
          )}
        </motion.form>
      </div>
    </div>
  );
}
