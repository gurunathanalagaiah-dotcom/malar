"use client";

import { motion } from "framer-motion";
import {
  CreditCard,
  Users,
  Vote,
  BookOpen,
  FileBadge,
  Car,
  Camera,
  UserCheck,
  Briefcase,
  CheckCircle2,
} from "lucide-react";

const documents = [
  {
    icon: CreditCard,
    title: "ஆதார அட்டை",
    description: "செல் நம்பர் இணைத்திருக்க வேண்டும்",
    required: true,
  },
  {
    icon: Users,
    title: "குடும்ப அட்டை / ஸ்மார்ட் ரேசன் கார்டு",
    description: "செல்லுபடியாகும் குடும்ப அட்டை",
    required: true,
  },
  {
    icon: Vote,
    title: "வாக்காளர் அட்டை மற்றும் படிப்பு சான்று",
    description: "செல்லுபடியாகும் வாக்காளர் அடையாள அட்டை",
    required: true,
  },
  {
    icon: BookOpen,
    title: "தேசியமயமாக்கப்பட்ட வங்கி புத்தகம்",
    description: "உறுப்பினரின் பெயரில் வங்கி கணக்கு விவரங்கள்",
    required: true,
  },
  {
    icon: FileBadge,
    title: "சாதிச்சான்று (SC / ST மட்டும்)",
    description: "SC / ST பிரிவினருக்கு மட்டுமே தேவை",
    required: false,
  },
  {
    icon: Car,
    title: "ஓட்டுனர் உரிமம் (டிரைவர்களுக்கு மட்டும்)",
    description: "ஆட்டோ / வாகன ஓட்டுனர்களுக்கு மட்டுமே தேவை",
    required: false,
  },
  {
    icon: Camera,
    title: "பாஸ்போர்ட் அளவு புகைப்படம் - 2",
    description: "சமீபத்திய புகைப்படங்கள் தேவை",
    required: true,
  },
  {
    icon: UserCheck,
    title: "வாரிசுதாரர் ஆதார அட்டை",
    description: "கணவன் / மனைவி / மகன் / மகள்",
    required: true,
  },
  {
    icon: Briefcase,
    title: "பணிச்சான்று",
    description: "உறுப்பினராக இணைந்தவுடன் சங்கத்தின் மூலம் வழங்கப்படும்",
    required: true,
  },
];

export default function Documents() {
  return (
    <section id="documents" className="py-20 sm:py-28 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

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
            className="inline-flex items-center gap-2 px-4 py-2 bg-premium-red/10 rounded-full text-premium-red text-sm font-semibold mb-4"
          >
            <FileBadge className="w-4 h-4" />
            தேவையான ஆவணங்கள்
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary mb-4">
            உறுப்பினராக சேர <span className="text-gradient">தேவையான ஆவணங்கள்</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            உறுப்பினராக சேர்வதற்கு கீழ்கண்ட ஆவணங்களை தயாராக வைத்திருக்க வேண்டும்
          </p>
        </motion.div>

        {/* Documents Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {documents.map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="card-premium p-5 h-full">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300">
                      <doc.icon className="w-6 h-6 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-bold text-text-primary leading-snug">
                          {doc.title}
                        </h3>
                        {doc.required && (
                          <span className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full font-semibold flex-shrink-0">
                            கட்டாயம்
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {doc.description}
                      </p>
                    </div>
                  </div>

                  {/* Check indicator */}
                  <motion.div
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.2 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
