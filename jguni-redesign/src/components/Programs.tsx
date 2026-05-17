"use client";

import { motion } from "framer-motion";
import { Laptop, Briefcase, Calculator, Atom, ArrowRight } from "lucide-react";

export default function Programs() {
  const categories = [
    {
      title: "Technology & Engineering",
      icon: <Laptop className="w-10 h-10 mb-4 text-brand dark:text-brand-light" />,
      courses: ["B.Tech Computer Science", "B.Tech AI & Data Science", "BCA / MCA", "MSc Cyber Security"],
      color: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Management & Business",
      icon: <Briefcase className="w-10 h-10 mb-4 text-brand dark:text-brand-light" />,
      courses: ["BBA / BBA (Hons)", "MBA", "International Trade & Finance", "Aviation & Hospitality"],
      color: "bg-orange-50 dark:bg-orange-900/20",
    },
    {
      title: "Commerce & Finance",
      icon: <Calculator className="w-10 h-10 mb-4 text-brand dark:text-brand-light" />,
      courses: ["B.Com / B.Com (Hons)", "B.Com (Hons) with ACCA", "M.Com (Hons)"],
      color: "bg-green-50 dark:bg-green-900/20",
    },
    {
      title: "Science & Research",
      icon: <Atom className="w-10 h-10 mb-4 text-brand dark:text-brand-light" />,
      courses: ["Forensic Science", "Clinical Embryology", "Quantum Computing", "Food & Nutrition"],
      color: "bg-purple-50 dark:bg-purple-900/20",
    }
  ];

  return (
    <section id="programs" className="py-24 bg-slate-50 dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-brand dark:text-brand-light font-bold tracking-wider uppercase text-sm mb-3">Academic Excellence</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
              Future-Ready <span className="text-accent">Programmes</span>
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Discover UGC-approved undergraduate, postgraduate, and doctoral programs aligned with NEP 2020 and designed for tomorrow's industry needs.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-8 rounded-3xl ${cat.color} hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-brand/20 shadow-sm hover:shadow-xl`}
            >
              {cat.icon}
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{cat.title}</h4>
              <ul className="space-y-3 mb-8">
                {cat.courses.map((course, cIdx) => (
                  <li key={cIdx} className="flex items-start text-slate-700 dark:text-slate-300 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 mr-3 flex-shrink-0"></span>
                    {course}
                  </li>
                ))}
              </ul>
              <a href="#" className="inline-flex items-center text-brand dark:text-brand-light font-bold hover:text-accent transition-colors">
                View All <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a href="#" className="inline-flex items-center px-8 py-4 border-2 border-brand dark:border-white text-brand dark:text-white rounded-full font-bold hover:bg-brand hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all">
            Explore All Programs
          </a>
        </motion.div>
      </div>
    </section>
  );
}
