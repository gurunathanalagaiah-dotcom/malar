"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import BenefitsTable from "@/components/BenefitsTable";
import Documents from "@/components/Documents";
import Professions from "@/components/Professions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <AnimatePresence>
      {isLoaded && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative overflow-hidden"
        >
          <ScrollProgress />
          <Header />
          <Hero />
          <Services />
          <BenefitsTable />
          <Documents />
          <Professions />
          <Contact />
          <Footer />
          <FloatingActions />
        </motion.main>
      )}
    </AnimatePresence>
  );
}
