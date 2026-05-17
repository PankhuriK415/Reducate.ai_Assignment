"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand dark:bg-brand-dark"></div>
      
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="white" strokeWidth="2" fill="none"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-[3rem] p-12 md:p-20 shadow-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
            Ready to Begin Your <span className="text-accent">Journey?</span>
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Take the first step towards a successful career. Apply now for the upcoming academic session and join a community of innovators.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto px-10 py-4 rounded-full bg-accent hover:bg-accent-light text-brand-dark font-bold text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-xl">
              Apply Now <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            <button className="w-full sm:w-auto px-10 py-4 rounded-full bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold text-lg transition-colors">
              Contact Admissions
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
