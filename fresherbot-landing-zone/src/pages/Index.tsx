import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { useEffect } from "react";
import TrustedBy from "@/components/TrustedBy";
import ScrollSlider from "@/components/Slider";
import Howtodo from "@/components/Howtodo";
import HrccScreen from "@/components/HrccScreen";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import { Testimonials } from "@/components/Testimonials";
import { motion } from "framer-motion";

type Props = {
  theme: string;
  setTheme: (theme: string) => void;
};

const Index = ({ theme, setTheme }: Props) => {
  useEffect(() => {
    document.title = "FresherBot - Launch Your Career Journey";
    document.body.style.padding = "0";
    document.body.style.margin = "0";
    document.documentElement.style.scrollBehavior = "smooth";
    document.body.style.backgroundColor = theme === "dark" ? "#121339" : "#ffffff";

    return () => {
      document.documentElement.style.scrollBehavior = "";
      document.body.style.padding = "";
      document.body.style.margin = "";
      document.body.style.backgroundColor = "";
    };
  }, [theme]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden bg-white dark:bg-[#121339] transition-colors duration-300">
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />

      <div className="bg-beige-50 dark:bg-[#1F1B3A] transition-colors duration-300">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <TrustedBy />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <ScrollSlider />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <HrccScreen />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <Howtodo />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}>
          <Testimonials />
        </motion.div>
      </div>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default Index;
