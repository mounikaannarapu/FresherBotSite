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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

const Features = () => {
  const featureSlides = [
    {
      icon: <HeadphonesIcon className="w-12 h-12 text-purple-600" />,
      title: "Industry Trainers",
      description:
        "Our Trainers are experienced developers and industry professionals who bring real-world expertise to every session.",
      rightTitle: "Choose Any Technology",
      rightDescription:
        "Our trainers will be ready in 24 hours with customized programs that match your learning goals.",
    },
    {
      icon: <Brain className="w-12 h-12 text-purple-600" />,
      title: "AI-Driven Learning Management",
      description:
        "Our platform uses artificial intelligence to personalize your learning experience and optimize your progress.",
      rightTitle: "Personalized Learning Paths",
      rightDescription:
        "Our AI system adapts to your pace and learning style, ensuring you master every concept effectively.",
    },
    {
      icon: <Briefcase className="w-12 h-12 text-purple-600" />,
      title: "Career Acceleration",
      description:
        "We provide the tools and mentorship needed to fast-track your professional development journey.",
      rightTitle: "Job-Ready Portfolio",
      rightDescription:
        "Build impressive projects that showcase your skills to potential employers and stand out in interviews.",
    },
    {
      icon: <Globe className="w-12 h-12 text-purple-600" />,
      title: "Global Networking",
      description:
        "Connect with peers and professionals from around the world to expand your opportunities.",
      rightTitle: "Industry Connections",
      rightDescription:
        "Gain access to our partner network of companies actively looking to hire fresh talent.",
    },
    {
      icon: <Award className="w-12 h-12 text-purple-600" />,
      title: "Recognized Certifications",
      description:
        "Earn credentials that are valued by employers and demonstrate your expertise.",
      rightTitle: "Skill Validation",
      rightDescription:
        "Our assessment system ensures your certifications truly reflect your capabilities.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#f3ecff] via-[#f7f5ff] to-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading Section */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-100 text-purple-700 mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Features
          </motion.span>

          <motion.h2
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-500">
              Top-Tier Features Built to Lead, Not Follow
            </span>
          </motion.h2>

          <motion.p
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Discover how our cutting-edge features empower your learning journey and set us apart from traditional educational platforms.
          </motion.p>
        </div>

        {/* Carousel for mobile */}
        <div className="block md:hidden">
          <Carousel className="max-w-md mx-auto">
            <CarouselContent>
              {featureSlides.map((slide, index) => (
                <CarouselItem key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="bg-white border border-purple-100 shadow-lg rounded-2xl p-6"
                  >
                    <div className="mb-4">{slide.icon}</div>
                    <h3 className="text-xl font-semibold text-purple-800 mb-2">{slide.title}</h3>
                    <p className="text-gray-600 mb-4">{slide.description}</p>
                    <div className="border-t pt-4 mt-4">
                      <h4 className="text-purple-700 font-semibold mb-1">{slide.rightTitle}</h4>
                      <p className="text-gray-600">{slide.rightDescription}</p>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg shadow-md" />
            <CarouselNext className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg shadow-md" />
          </Carousel>
        </div>

        {/* Grid for desktop */}
        <div className="hidden md:grid grid-cols-2 gap-8">
          {featureSlides.map((slide, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white border border-purple-100 rounded-2xl shadow-lg p-8 flex flex-col justify-between"
            >
              <div className="mb-4">{slide.icon}</div>
              <h3 className="text-xl font-semibold text-purple-800 mb-2">{slide.title}</h3>
              <p className="text-gray-600 mb-4">{slide.description}</p>
              <div className="border-t pt-4 mt-4">
                <h4 className="text-purple-700 font-semibold mb-1">{slide.rightTitle}</h4>
                <p className="text-gray-600">{slide.rightDescription}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
