"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const navItems = [
  { label: "முகப்பு", href: "#hero" },
  { label: "நலவாரிய சேவைகள்", href: "#services" },
  { label: "உதவித்தொகைகள்", href: "#benefits" },
  { label: "ஆவணங்கள்", href: "#documents" },
  { label: "தொழில் வகைகள்", href: "#professions" },
  { label: "தொடர்புக்கு", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section
      const sections = ["hero", "services", "benefits", "documents", "professions", "contact"];
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-2xl shadow-soft border-b border-border/30"
            : "bg-transparent"
        }`}
      >
        <div className="section-padding">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-2 sm:gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-2xl sm:text-3xl">🌸</span>
              <div className="hidden sm:block">
                <h1
                  className={`text-sm sm:text-base font-bold leading-tight transition-colors duration-300 ${
                    isScrolled ? "text-primary" : "text-white"
                  }`}
                >
                  மலர் ஆன்லைன் பதிவு மையம்
                </h1>
                <p
                  className={`text-[10px] sm:text-xs transition-colors duration-300 ${
                    isScrolled ? "text-text-secondary" : "text-white/80"
                  }`}
                >
                  கனிஷ்கா கட்டுமானம் நலச் சங்கம்
                </p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <motion.button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative px-3 xl:px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
                    isScrolled
                      ? activeSection === item.href.replace("#", "")
                        ? "text-primary"
                        : "text-text-primary hover:text-primary"
                      : activeSection === item.href.replace("#", "")
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  {activeSection === item.href.replace("#", "") && (
                    <motion.div
                      layoutId="activeNav"
                      className={`absolute inset-0 rounded-full border-2 ${
                        isScrolled ? "border-primary/20" : "border-white/30"
                      }`}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </nav>

            {/* Phone & CTA */}
            <div className="flex items-center gap-2 sm:gap-4">
              <motion.a
                href="tel:9150086906"
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isScrolled
                    ? "bg-primary text-white hover:bg-premium-red"
                    : "bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/30"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-4 h-4" />
                <span>91500 86906</span>
              </motion.a>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden p-2 rounded-full transition-colors ${
                  isScrolled
                    ? "text-text-primary hover:bg-gray-100"
                    : "text-white hover:bg-white/20"
                }`}
                whileTap={{ scale: 0.9 }}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl pt-20"
          >
            <div className="flex flex-col items-center gap-4 p-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.href)}
                  className="text-xl font-semibold text-text-primary hover:text-primary transition-colors py-3"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.a
                href="tel:9150086906"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full text-lg font-semibold mt-4"
              >
                <Phone className="w-5 h-5" />
                91500 86906
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
