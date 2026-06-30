"use client";

import { motion } from "framer-motion";
import {
  FileText,
  RefreshCw,
  GraduationCap,
  Heart,
  Baby,
  Glasses,
  PiggyBank,
  AlertTriangle,
  Shield,
  FileCheck,
  Home,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "புதிய நலவாரிய அட்டை பெற்றுத்தரப்படும்",
    description: "புதிய உறுப்பினர்களுக்கு நலவாரிய அட்டை விரைவாகப் பெற்றுத் தரப்படும்",
    gradient: "from-primary to-premium-red",
  },
  {
    icon: RefreshCw,
    title: "பதிவு செய்த அட்டை புதுப்பித்தல்",
    description: "காலாவதியான அட்டைகளை எளிதாக புதுப்பிக்கலாம்",
    gradient: "from-secondary to-premium-orange",
  },
  {
    icon: GraduationCap,
    title: "குழந்தைகள் பள்ளி / கல்லூரி கல்வி உதவி தொகை விண்ணப்பம்",
    description: "குழந்தைகளின் கல்விக்கு உதவித்தொகை பெறுவதற்கான விண்ணப்பம்",
    gradient: "from-primary to-secondary",
  },
  {
    icon: Heart,
    title: "திருமண உதவித்தொகை விண்ணப்பம்",
    description: "திருமண உதவித்தொகை பெறுவதற்கான விண்ணப்ப சேவை",
    gradient: "from-premium-red to-primary",
  },
  {
    icon: Baby,
    title: "மகப்பேறு உதவித்தொகை விண்ணப்பம்",
    description: "மகப்பேறு உதவித்தொகை பெறுவதற்கான விண்ணப்ப சேவை",
    gradient: "from-secondary to-accent",
  },
  {
    icon: Glasses,
    title: "கண் கண்ணாடி உதவித்தொகை விண்ணப்பம்",
    description: "கண் கண்ணாடி உதவித்தொகை பெறுவதற்கான விண்ணப்பம்",
    gradient: "from-accent to-secondary",
  },
  {
    icon: PiggyBank,
    title: "மாதந்தோறும் பென்சன் விண்ணப்பம் (60 வயதுக்கு மேல்)",
    description: "60 வயதுக்கு மேற்பட்டவர்களுக்கு மாதாந்திர ஓய்வூதியம்",
    gradient: "from-primary to-accent",
  },
  {
    icon: AlertTriangle,
    title: "விபத்து மரணம் மற்றும் ஊனம் உதவித்தொகை விண்ணப்பம்",
    description: "விபத்து மரணம் மற்றும் ஊனம் உதவித்தொகை விண்ணப்ப சேவை",
    gradient: "from-premium-red to-secondary",
  },
  {
    icon: Shield,
    title: "இயற்கை மரண உதவித்தொகை விண்ணப்பம்",
    description: "இயற்கை மரணத்திற்கான உதவித்தொகை விண்ணப்பம்",
    gradient: "from-secondary to-primary",
  },
  {
    icon: FileCheck,
    title: "ஓய்வூதியகாரர்களுக்கு உயிர் வாழ் சான்றிதழ்",
    description: "ஓய்வூதியம் பெறுபவர்களுக்கு உயிர் வாழ் சான்றிதழ் வழங்கல்",
    gradient: "from-accent to-premium-orange",
  },
  {
    icon: Home,
    title: "வீடு கட்ட நிதி உதவி விண்ணப்பம்",
    description: "வீடு கட்ட நிதி உதவி பெறுவதற்கான விண்ணப்ப சேவை",
    gradient: "from-premium-orange to-secondary",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="section-padding relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-semibold mb-4"
          >
            <SparklesIcon />
            நலவாரிய சேவைகள்
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary mb-4">
            நலவாரிய <span className="text-gradient">சேவைகள்</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            அனைத்து நலவாரிய சேவைகளும் ஒரே இடத்தில் - விரைவாகவும் நம்பகமாகவும்
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="card-premium p-6 h-full flex flex-col">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-glow transition-shadow duration-500`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-text-primary mb-2 leading-snug">
                  {service.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SparklesIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}
