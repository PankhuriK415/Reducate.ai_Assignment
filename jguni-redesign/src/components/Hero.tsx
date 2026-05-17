"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 to-brand/70 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent-light text-sm font-semibold tracking-wider uppercase backdrop-blur-sm border border-accent/30"
          >
            Excellence is a matter of choice
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
            Knowledge Beyond <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">
              The Pages of Books
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-slate-200 font-light">
            Empowering students with experiential learning, industry-relevant curriculum, and global perspectives at Ahmedabad's premier Tech-Driven University.
          </p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-8"
          >
            <a
              href="#programs"
              className="w-full sm:w-auto px-8 py-4 text-lg font-bold rounded-full bg-accent hover:bg-accent-light text-brand-dark transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(245,166,35,0.4)] flex items-center justify-center gap-2"
            >
              Explore Programs <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#about"
              className="w-full sm:w-auto px-8 py-4 text-lg font-bold rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md transition-all transform hover:scale-105"
            >
              Discover Our Campus
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative shapes */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg className="relative block w-full h-[100px] md:h-[150px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118,152.46,130,224.84,119.5,259.37,114.62,290.9,101.9,321.39,56.44Z" className="fill-white dark:fill-slate-950"></path>
        </svg>
      </div>
    </div>
  );
}
