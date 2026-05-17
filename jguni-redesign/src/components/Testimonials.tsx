"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Jigardan Gadhvi",
      role: "Celebrity Singer",
      content: "As a celebrity singer today, I owe a great deal to JG for shaping me into the person I am. The faculty members were more than just teachers; they served as mentors who supported and guided us at every step. Even today, the values and principles that I imbibed at JG continue to serve as a guiding light for me.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Yatendra Sinh Joddha",
      role: "Technical Head, TCS",
      content: "My education at JG has played a pivotal role in shaping my career. The BCA program provided me with a strong foundation in IT. Today, I draw upon the skills and knowledge that I gained at JG on a daily basis. The focus on learning and staying up-to-date with the latest trends have been invaluable.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Shrushti Raval",
      role: "Alumnus",
      content: "My time at JG has enriched my life in many ways. It has provided me with the necessary tools to enhance my skills. The faculty at the University were supportive and dedicated to helping students achieve their goals. They challenged us to think critically and communicate effectively.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-brand dark:text-brand-light font-bold tracking-wider uppercase text-sm mb-3">Student Success</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
              Hear From Our <span className="text-accent">Alumni</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl relative shadow-lg hover:shadow-xl transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-brand/10 dark:text-brand-light/10" />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-accent"
                />
                <div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-brand dark:text-brand-light font-medium">{testimonial.role}</p>
                </div>
              </div>
              
              <p className="text-slate-600 dark:text-slate-400 italic relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
