"use client";

import { useEffect } from "react";
import { motion, easeOut } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueCards from "@/components/ValueCards";
import TrustedBy from "@/components/TrustedBy";
import FeaturedPrograms from "@/components/FeaturedPrograms";
import Features from "@/components/Features";
import Whyfresherbot from "@/components/Whyfresherbot";
import HowWeDoIt from "@/components/HowWeDoIt"; // ✅ Newly inserted in flow
import StatisticsSection from "@/components/StatisticsSection";
import Competitors from "@/components/Competitors";
import HrccScreen from "@/components/HrccScreen";
import ScrollSlider from "@/components/Slider";
import Howtodo from "@/components/Howtodo";
import { Testimonials } from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

const Index = () => {
  const { theme } = useTheme();

  useEffect(() => {
    document.title = "FresherBot - Launch Your Career Journey";
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden bg-white dark:bg-[#121339] transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Value Cards Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <ValueCards />
      </motion.div>

      <div className="bg-beige-50 dark:bg-[#1F1B3A] transition-colors duration-300">

        {/* Trusted By */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <TrustedBy />
        </motion.div>

        {/* Featured Programs */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <FeaturedPrograms />
        </motion.div>

        {/* Features */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <Features />
        </motion.div>

        {/* Why FresherBot */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <Whyfresherbot />
        </motion.div>

        {/* How We Do It */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <HowWeDoIt />
        </motion.div>

        {/* Statistics Section */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <StatisticsSection />
        </motion.div>

        {/* Competitors */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <Competitors />
        </motion.div>

        {/* HRCC Screen */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <HrccScreen />
        </motion.div>

        {/* Scroll Slider */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <ScrollSlider />
        </motion.div>

        {/* How To Do (Steps) */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <Howtodo />
        </motion.div>

        {/* Testimonials */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <Testimonials />
        </motion.div>

        {/* CTA */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <CTASection />
        </motion.div>

      </div>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default Index;
