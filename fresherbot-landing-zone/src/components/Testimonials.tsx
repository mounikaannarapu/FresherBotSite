"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "FresherBot helped me land my first job in tech within just 2 months of completing their program.",
    author: "NTR",
    position: "Software Developer",
    company: "TechCorp",
  },
  {
    quote:
      "The training programs are comprehensive and aligned perfectly with industry requirements.",
    author: "Rahul Kumar",
    position: "Data Analyst",
    company: "Analytics Inc.",
  },
  {
    quote:
      "As an employer, finding qualified freshers has never been easier. The platform provides great talent.",
    author: "RAM CHARAN",
    position: "HR Manager",
    company: "InnovateTech",
  },
  {
    quote:
      "Our college's placement rates improved by 40% after partnering with FresherBot.",
    author: "Dr. SANDEEP REDDY VANGA",
    position: "Placement Director",
    company: "Engineering College",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#f6f0ff] dark:bg-[#0f0c24] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300 mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Testimonials
          </motion.span>
          <motion.h2
            className="text-4xl font-bold mb-4 text-gray-900 dark:text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-violet-600 dark:from-purple-400 dark:to-violet-500">
              What People Say
            </span>
          </motion.h2>
          <motion.p
            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Hear from our users about how FresherBot helped them succeed.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="space-y-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 border-l-4 border-purple-400 pl-6 pr-2 py-4 dark:border-purple-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Quote */}
              <div className="flex-1 relative">
                <Quote className="absolute -top-6 -left-6 text-purple-200 dark:text-purple-700 w-12 h-12" />
                <p className="text-xl leading-relaxed text-gray-800 dark:text-gray-100 italic">
                  “{testimonial.quote}”
                </p>
              </div>

              {/* Author */}
              <div className="text-left md:text-right md:max-w-sm">
                <p className="font-semibold text-purple-800 dark:text-purple-300 text-lg">
                  {testimonial.author}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {testimonial.position}, {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
