"use client";

import { motion } from "framer-motion";
import { IndianRupee, Table2 } from "lucide-react";

const benefitsData = [
  { type: "6–9 ஆம் வகுப்பு", construction: "₹1000", auto: "₹1000", labor: "₹1000" },
  { type: "10 ஆம் வகுப்பு", construction: "₹2400", auto: "₹1000", labor: "₹1000" },
  { type: "10 ஆம் வகுப்பு தேர்ச்சி", construction: "₹2400", auto: "₹1000", labor: "₹1000" },
  { type: "11 ஆம் வகுப்பு (பெண்)", construction: "₹3000", auto: "₹1000", labor: "₹1000" },
  { type: "12 ஆம் வகுப்பு (பெண்)", construction: "₹3000", auto: "₹1500", labor: "₹1500" },
  { type: "12 ஆம் வகுப்பு தேர்ச்சி", construction: "₹3000", auto: "₹1500", labor: "₹1500" },
  { type: "இளங்கலை", construction: "₹5000", auto: "₹4000", labor: "₹1500" },
  { type: "முதுகலை", construction: "₹5000", auto: "₹4000", labor: "₹4000" },
  { type: "தொழில்நுட்ப இளங்கலை", construction: "₹5000", auto: "₹4000", labor: "₹4000" },
  { type: "தொழில்நுட்ப முதுகலை", construction: "₹7000", auto: "₹6000", labor: "₹6000" },
  { type: "Ph.D (வருடத்திற்கு)", construction: "₹15000", auto: "—", labor: "—" },
  { type: "MBBS / IIT / IIM", construction: "₹50000", auto: "₹6000", labor: "₹6000" },
  { type: "திருமண உதவி", construction: "₹20000", auto: "₹5000 / ₹3000", labor: "₹5000 / ₹3000" },
  { type: "மகப்பேறு", construction: "₹18000", auto: "₹1800", labor: "₹6000" },
  { type: "மாதாந்திர ஓய்வூதியம்", construction: "₹1200", auto: "₹1200", labor: "₹1200" },
  { type: "கண் கண்ணாடி", construction: "₹750", auto: "₹750", labor: "₹750" },
  { type: "விபத்து மரணம்", construction: "₹2,00,000", auto: "₹2,00,000", labor: "₹1,25,000" },
  { type: "இயற்கை மரணம்", construction: "₹55,000", auto: "₹55,000", labor: "₹35,000" },
];

export default function BenefitsTable() {
  return (
    <section id="benefits" className="py-20 sm:py-28 bg-alt-section relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />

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
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-semibold mb-4"
          >
            <IndianRupee className="w-4 h-4" />
            உதவித்தொகை விவரங்கள்
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary mb-4">
            உதவித்தொகை <span className="text-gradient">விவரங்கள்</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            வெவ்வேறு நல வாரியங்களுக்கான உதவித்தொகை விவரங்கள்
          </p>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-soft overflow-hidden border border-border/50">
            <div className="table-container">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="bg-gradient-to-r from-primary to-secondary text-white">
                    <th className="px-4 sm:px-6 py-4 text-left text-sm font-bold sticky left-0 bg-gradient-to-r from-primary to-secondary z-10 min-w-[180px]">
                      <div className="flex items-center gap-2">
                        <Table2 className="w-4 h-4" />
                        உதவி வகை
                      </div>
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-center text-sm font-bold min-w-[140px]">
                      கட்டுமான நல வாரியம்
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-center text-sm font-bold min-w-[140px]">
                      ஆட்டோ வாகன நல வாரியம்
                    </th>
                    <th className="px-4 sm:px-6 py-4 text-center text-sm font-bold min-w-[140px]">
                      உடலுழைப்பு நல வாரியம்
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {benefitsData.map((row, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.03 }}
                      className={`border-b border-border/30 transition-colors duration-300 hover:bg-primary/5 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                      }`}
                    >
                      <td className="px-4 sm:px-6 py-3.5 text-sm font-semibold text-text-primary sticky left-0 bg-inherit z-10">
                        {row.type}
                      </td>
                      <td className="px-4 sm:px-6 py-3.5 text-sm text-center font-bold text-primary">
                        {row.construction}
                      </td>
                      <td className="px-4 sm:px-6 py-3.5 text-sm text-center font-bold text-secondary">
                        {row.auto}
                      </td>
                      <td className="px-4 sm:px-6 py-3.5 text-sm text-center font-bold text-premium-orange">
                        {row.labor}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-text-secondary text-sm mt-6"
          >
            * மேற்கண்ட தொகைகள் அரசு விதிமுறைகளுக்கு உட்பட மாற்றத்திற்கு உட்படும்
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
