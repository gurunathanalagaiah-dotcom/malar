"use client";

import { motion } from "framer-motion";
import { Hammer, Briefcase } from "lucide-react";

const constructionProfessions = [
  "கொத்தனார்", "கல் உடைப்பவர்", "தச்சர்", "பெயிண்டர்", "கம்பி வளைப்பவர்",
  "எலக்ட்ரீசியன்", "மெக்கானிக்", "கிணறு தோண்டுபவர்", "வெல்டர்",
  "தலைமை கூலியாள்", "கூலியாள்", "காவலாளி", "பந்தல் கட்டுமானம்",
  "சொங்கல் சூலை தொழிலாளர்", "மரம் உடைப்பவர்",
];

const otherProfessions = [
  "ஆட்டோ", "டாக்சி", "கார்", "வேன்", "டெம்போ", "லாரி", "பேருந்து",
  "கனரக வாகன ஓட்டுனர்", "சுமை ஏற்றுபவர்", "இறக்குபவர்", "அப்பளம் தயாரிப்பவர்",
  "தேங்காய் உரிப்பவர்", "உணவு நிறுவன தொழிலாளர்", "சலவை தொழில்",
  "முடி திருத்துவோர்", "அழகு நிலைய தொழிலாளர்", "தெரு வியாபாரிகள்",
  "பாதையோர வணிகர்கள்", "ரைஸ்மில்", "மாவு ஆலை", "எண்ணெய் ஆலை",
  "மண்பாண்ட தொழில்", "கடைகள்", "நிறுவன பணியாளர்கள்", "தையல் தொழில்",
  "தீப்பெட்டி தொழில்", "வீட்டு பணியாளர்கள்", "சைக்கிள் பழுது பார்ப்பவர்",
  "ஒலியர்கள்", "வீடியோ / புகைப்படம் எடுப்பவர்", "எலக்ட்ரானிக் பொருட்கள் பழுது பார்ப்பவர்",
  "பனைமரம் தொழிலாளர்", "கைத்தறி தொழிலாளர்",
];

export default function Professions() {
  return (
    <section id="professions" className="py-20 sm:py-28 bg-alt-section relative overflow-hidden">
      <div className="section-padding relative z-10">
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
            className="inline-flex items-center gap-2 px-4 py-2 bg-premium-orange/10 rounded-full text-premium-orange text-sm font-semibold mb-4"
          >
            <Briefcase className="w-4 h-4" />
            தொழில் வகைகள்
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary mb-4">
            தொழில் <span className="text-gradient">வகைகள்</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            பின்வரும் தொழில்களில் ஈடுபடுபவர்கள் உறுப்பினராகலாம்
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass bg-white/50 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/50"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-premium-red flex items-center justify-center">
                <Hammer className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">கட்டுமான தொழில் வகைகள்</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {constructionProfessions.map((profession, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 bg-gradient-to-r from-primary/10 to-premium-red/10 text-primary rounded-full text-sm font-semibold border border-primary/10 hover:shadow-md hover:border-primary/30 transition-all cursor-default"
                >
                  {profession}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass bg-white/50 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/50"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-premium-orange flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">அமைப்பு சாரா தொழில் வகைகள்</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {otherProfessions.map((profession, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.02 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 bg-gradient-to-r from-secondary/10 to-premium-orange/10 text-secondary rounded-full text-sm font-semibold border border-secondary/10 hover:shadow-md hover:border-secondary/30 transition-all cursor-default"
                >
                  {profession}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
