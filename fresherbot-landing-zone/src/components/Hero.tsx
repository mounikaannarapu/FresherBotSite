import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "@/context/ThemeContext";

const Hero = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  const stats = [
    {
      number: "16K+",
      label: "Businesses",
      color: "#8B5CF6",
      subtext: "Projects on-track and more profitable.",
    },
    {
      number: "1.4M+",
      label: "Client relationships",
      color: "#A78BFA",
      subtext: "Managed with precision and transparency.",
    },
    {
      number: "17K+",
      label: "New projects",
      color: "#C4B5FD",
      subtext: "Launched weekly across industries.",
    },
    {
      number: "40M+",
      label: "Billable hours",
      color: "#E5E0FF",
      subtext: "Logged in 2024 — that’s serious productivity.",
    },
  ];

  return (
    <section className="w-full overflow-hidden transition-colors duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-sans">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/Images/hero_wallpaper.avif"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30 dark:from-gray-900/80 dark:to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-6xl px-6 mx-auto text-center">
          <motion.h1
            custom={1}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-snug tracking-tight text-white"
          >
            Build Your Career with <span className="text-[#A78BFA]">Confidence</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-white/90"
          >
            AI-powered tools and tailored paths made for freshers, with real results and zero fluff.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeUp}
            className="mt-8 flex flex-col sm:flex-row gap-5 justify-center"
          >
            <Button
              size="lg"
              className="rounded-full px-8 py-4 text-white bg-[#8B5CF6] hover:bg-[#7B65E8] shadow-lg hover:scale-105 transition-transform"
              asChild
            >
              <Link to="/get-started">Get Started</Link>
            </Button>

            <Button
              size="lg"
              className="rounded-full px-8 py-4 border border-white/50 text-white bg-white/10 hover:bg-white/20 hover:border-white transition-all"
              asChild
            >
              <Link to="/book-demo">Book a Demo</Link>
            </Button>
          </motion.div>

          <motion.p
            custom={4}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeUp}
            className="mt-4 text-sm text-white/60"
          >
            30-day free trial. No credit card required.
          </motion.p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[#F8FAFC] dark:bg-[#1F2937] py-20 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white">
              Trusted by ambitious learners and modern teams
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transform hover:scale-105 transition-transform duration-300 text-center"
              >
                <h4 className="text-4xl font-bold" style={{ color: stat.color }}>
                  {stat.number}
                </h4>
                <p className="text-gray-800 dark:text-white font-medium mt-2">{stat.label}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{stat.subtext}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
