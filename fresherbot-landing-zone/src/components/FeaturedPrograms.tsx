"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const programs = [
  {
    title: "Full Stack Development",
    duration: "12 weeks",
    level: "Beginner to Intermediate",
    highlights: ["HTML/CSS/JS", "React", "Node.js", "MongoDB"],
    color: "from-purple-500 to-indigo-500",
  },
  {
    title: "Data Science & Analytics",
    duration: "10 weeks",
    level: "Intermediate",
    highlights: ["Python", "Pandas", "SQL", "DataViz"],
    color: "from-teal-500 to-blue-500",
  },
  {
    title: "AI & Machine Learning",
    duration: "14 weeks",
    level: "Advanced",
    highlights: ["TensorFlow", "NLP", "Deep Learning", "Projects"],
    color: "from-pink-500 to-red-500",
  },
  {
    title: "Cloud Computing",
    duration: "8 weeks",
    level: "Intermediate",
    highlights: ["AWS", "Docker", "CI/CD", "Serverless"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "Cybersecurity Essentials",
    duration: "6 weeks",
    level: "Beginner",
    highlights: ["Ethical Hacking", "Threat Models", "Tools"],
    color: "from-red-500 to-rose-500",
  },
  {
    title: "UI/UX Design Fundamentals",
    duration: "5 weeks",
    level: "All Levels",
    highlights: ["Figma", "Design Systems", "Accessibility"],
    color: "from-green-500 to-lime-500",
  },
  {
    title: "Interview Mastery",
    duration: "4 weeks",
    level: "All Levels",
    highlights: ["Resume", "Technical Rounds", "HR Prep"],
    color: "from-indigo-500 to-purple-600",
  },
  {
    title: "Startup & Entrepreneurship",
    duration: "6 weeks",
    level: "Beginner to Intermediate",
    highlights: ["Business Model", "MVPs", "Pitching", "Funding"],
    color: "from-cyan-500 to-sky-500",
  },
];

const FeaturedPrograms = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900 transition-colors duration-300">
      <div className="text-center mb-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1 text-sm font-medium text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-300 rounded-full mb-4">
            Learn & Grow
          </span>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Explore Our Skill Programs
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Carefully crafted programs to take you from learner to leader in your field.
          </p>
        </motion.div>
      </div>

      {/* Masonry-style grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-6 max-w-7xl mx-auto">
        {programs.map((program, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="rounded-xl bg-white/60 dark:bg-white/10 backdrop-blur-lg shadow-lg border border-white/30 dark:border-white/10 p-5 hover:shadow-2xl transition-all"
          >
            <div
              className={`w-full h-1 rounded-full mb-4 bg-gradient-to-r ${program.color}`}
            ></div>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {program.title}
            </h3>

            <div className="flex items-center text-sm text-gray-600 dark:text-gray-300 mb-1">
              <Clock className="w-4 h-4 mr-2 text-purple-500" />
              {program.duration}
            </div>

            <div className="flex items-center text-sm text-gray-600 dark:text-gray-300 mb-3">
              <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
              {program.level}
            </div>

            <ul className="text-sm text-gray-700 dark:text-gray-400 space-y-1 mb-4">
              {program.highlights.map((item, i) => (
                <li key={i} className="flex items-center">
                  <span className="mr-2 text-purple-400">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <Button
              variant="ghost"
              className="text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-purple-200"
              asChild
            >
              <Link to="/candidate/programs">Learn More</Link>
            </Button>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-14">
        <Button
          className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white px-8 py-4 rounded-lg text-lg shadow-lg hover:brightness-110 transition"
          asChild
        >
          <Link to="/candidate/programs">
            Browse All Programs
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default FeaturedPrograms;
