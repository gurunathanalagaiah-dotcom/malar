"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d246.12915186182335!2d77.4118344!3d9.2383569!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b069225e3eabfcd%3A0x65a6924d5ecdae6c!2s6CQ6%2BCP4%2C%20Vasudevanallur%2C%20Tamil%20Nadu%20627758!5e0!3m2!1sen!2sin!4v1782835360840!5m2!1sen!2sin";

  return (
    <section id="contact" className="py-20 sm:py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      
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
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-semibold mb-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            தொடர்புக்கு
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary mb-4">
            தொடர்புக்கு <span className="text-gradient">வரவேற்கிறோம்</span>
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-8">
          {/* Contact Info - Takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="card-premium p-8">
              <h3 className="text-2xl font-bold text-text-primary mb-6">எங்களை தொடர்பு கொள்ள</h3>
              
              <div className="space-y-5">
                <motion.a
                  href="tel:9150086906"
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl group"
                >
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:shadow-glow transition-shadow">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary mb-1">தொலைபேசி</p>
                    <p className="text-2xl font-bold text-primary">91500 86906</p>
                  </div>
                </motion.a>

                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-secondary/5 to-accent/5 rounded-2xl">
                  <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center shadow-lg shadow-secondary/30 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary mb-1">முகவரி</p>
                    <div className="text-text-primary font-medium leading-relaxed">
                      <p>வடக்கு ரதவீதி</p>
                      <p>செண்பக விநாயகர் கோவில் அருகில்</p>
                      <p>வாசுதேவநல்லூர் - 627758</p>
                      <p>சிவகிரி தாலுகா, தென்காசி மாவட்டம்</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-accent/5 to-primary/5 rounded-2xl">
                  <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/30 flex-shrink-0">
                    <Clock className="w-6 h-6 text-text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary mb-1">பணி நேரம்</p>
                    <p className="text-text-primary font-medium">திங்கள் - ஞாயிறு: காலை 9:00 - மாலை 6:00</p>
                    <p className="text-xs text-primary font-semibold mt-1.5 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                      காலை 9:00 மணிக்கு மேல் அழைத்து உறுதி செய்து கொள்ளவும்
                    </p>
                  </div>
                </div>
              </div>

              <motion.a
                href="tel:9150086906"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl text-lg font-bold shadow-lg shadow-primary/30 hover:shadow-xl transition-shadow"
              >
                <Phone className="w-6 h-6" />
                இப்போதே தொடர்பு கொள்ளுங்கள்
              </motion.a>
            </div>
          </motion.div>

          {/* Google Map - Takes 3 columns */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 h-full min-h-[400px] lg:min-h-0"
          >
            <div className="card-premium p-2 h-full">
              <div className="relative w-full h-full rounded-2xl overflow-hidden min-h-[450px]">
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="மலர் ஆன்லைன் பதிவு மையம் - வாசுதேவநல்லூர்"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}