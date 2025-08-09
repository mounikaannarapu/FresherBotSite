"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Zap, Users, Book } from "lucide-react";

const reasons = [
  {
    step: 1,
    title: "Trusted & Secure",
    description:
      "Your data is protected with enterprise-grade security and privacy practices.",
    icon: <CheckCircle className="text-green-500 w-6 h-6" />,
  },
  {
    step: 2,
    title: "Fast Learning System",
    description:
      "AI-powered tools personalize your learning path and accelerate your progress.",
    icon: <Zap className="text-yellow-500 w-6 h-6" />,
  },
  {
    step: 3,
    title: "Community First",
    description:
      "Collaborate and learn with an active network of students, mentors, and alumni.",
    icon: <Users className="text-blue-500 w-6 h-6" />,
  },
  {
    step: 4,
    title: "Always Updated",
    description:
      "Curriculum tailored to industry needs — regularly refreshed with trends & tech.",
    icon: <Book className="text-purple-500 w-6 h-6" />,
  },
];

const WhyFresherBot = () => {
  return (
    <section className="py-20 bg-white dark:bg-[#0d0f1d] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Why Choose <span className="text-purple-600">FresherBot?</span>
          </motion.h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            We’re focused on your success from day one. Here's what sets us apart.
          </p>
        </div>

        <div className="relative border-l-2 border-purple-100 dark:border-purple-800 ml-4">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-10 pl-8 relative"
            >
              <div className="absolute -left-4 top-1.5 bg-white dark:bg-[#0d0f1d] rounded-full p-1 shadow">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-1">
                {item.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyFresherBot;
