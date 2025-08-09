"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  HeadphonesIcon,
  Brain,
  Briefcase,
  Globe,
  Award,
} from "lucide-react";

const features = [
  {
    icon: HeadphonesIcon,
    title: "Industry Trainers",
    description:
      "Learn from real-world developers who tailor training to current market demands.",
    detailTitle: "Choose Any Technology",
    detailDescription:
      "Get customized programs within 24 hours that align with your goals.",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    icon: Brain,
    title: "AI-Driven Learning",
    description:
      "Your learning experience evolves with you using adaptive AI algorithms.",
    detailTitle: "Personalized Paths",
    detailDescription:
      "AI adjusts content based on your speed, memory, and interests.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Briefcase,
    title: "Career Acceleration",
    description:
      "Everything you need to fast-track your professional goals and land better roles.",
    detailTitle: "Job-Ready Portfolio",
    detailDescription:
      "Projects built with mentorship give you credibility in interviews.",
    gradient: "from-green-500 to-lime-500",
  },
  {
    icon: Globe,
    title: "Global Networking",
    description:
      "Access a professional network of alumni, mentors, and global peers.",
    detailTitle: "Industry Connections",
    detailDescription:
      "We connect you directly with hiring partners & job boards.",
    gradient: "from-pink-500 to-red-500",
  },
  {
    icon: Award,
    title: "Recognized Certifications",
    description:
      "Showcase verified credentials that validate your expertise worldwide.",
    detailTitle: "Skill Validation",
    detailDescription:
      "Each certification is earned through assessments, not just attendance.",
    gradient: "from-yellow-500 to-orange-500",
  },
];

const Features = () => {
  return (
    <section className="relative py-24 bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900 transition-all">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 mb-4"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Our Edge
          </motion.span>
          <motion.h2
            className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-500 dark:from-purple-400 dark:to-indigo-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Why Learners Choose Us
          </motion.h2>
          <motion.p
            className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Our platform is purpose-built to deliver exceptional learning with results that last.
          </motion.p>
        </div>

        {/* Timeline layout for desktop */}
        <div className="hidden md:block relative pl-6 border-l-4 border-purple-400 dark:border-purple-600">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative mb-14 pl-8"
              >
                {/* Icon bubble */}
                <div className="absolute -left-7 top-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md bg-gradient-to-r ${feature.gradient}`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">{feature.description}</p>
                  <div className="border-t pt-3 mt-3 border-gray-200 dark:border-gray-700">
                    <h4 className="font-medium text-purple-700 dark:text-purple-400 mb-1">
                      {feature.detailTitle}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.detailDescription}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Card layout for mobile */}
        <div className="md:hidden space-y-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-6"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-gradient-to-r ${feature.gradient}`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-3">{feature.description}</p>
                <div className="border-t pt-3 mt-3 border-gray-200 dark:border-gray-700">
                  <h4 className="font-medium text-purple-700 dark:text-purple-400 mb-1">
                    {feature.detailTitle}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{feature.detailDescription}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
