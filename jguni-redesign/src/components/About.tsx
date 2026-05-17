"use client";

import { motion } from "framer-motion";
import { BookOpen, MonitorPlay, Users, Wifi } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <MonitorPlay className="w-8 h-8 text-brand" />,
      title: "Tech-Driven",
      description: "New Age Tech-Driven University offering programmes that evolve as per future industry demand."
    },
    {
      icon: <Users className="w-8 h-8 text-brand" />,
      title: "Expert Faculty",
      description: "Inspiration by dynamic, brilliant scholars with vast academic knowledge and real-world experience."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-brand" />,
      title: "Experiential Learning",
      description: "Exposure to real-life projects and whole brain learning pedagogy to develop hands-on expertise."
    },
    {
      icon: <Wifi className="w-8 h-8 text-brand" />,
      title: "Modern Campus",
      description: "State-of-the-art infrastructure including IIoT Lab, R&D + Incubation, and Tech-enabled Library."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-brand dark:text-brand-light font-bold tracking-wider uppercase text-sm mb-3">About JG University</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
              Shaping Future Leaders Through <span className="text-accent">Experiential Learning</span>
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              JG University empowers its students not to restrict themselves rather explore and gain wisdom beyond the pages of books. Our pedagogy is designed to match everyday challenges while bringing out academic brilliance.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Sponsored by the ASIA Charitable Trust, which has successfully managed 17 colleges and 3 schools since 1965, we strike a perfect equilibrium between state-of-the-art infrastructure and high-quality global education.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand to-accent rounded-[2rem] transform rotate-3 scale-105 opacity-20 dark:opacity-40 blur-xl"></div>
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Students collaborating" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <div className="flex items-center gap-4 text-white">
                  <div className="text-5xl font-bold text-accent">50+</div>
                  <div className="text-lg font-medium leading-tight">Years of<br/>Educational Excellence</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
