import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  const imageAnimation = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.3,
        duration: 0.6,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const stats = [
    {
      number: "16K+",
      label: "Businesses",
      color: "#C9B8FF",
      subtext: "Keeping projects on-track, more profitable and less-nightmarish.",
    },
    {
      number: "1.4M+",
      label: "Client relationships",
      color: "#D3C1FF",
      subtext: "Managed each year. We just help keep the sparks flying.",
    },
    {
      number: "17K+",
      label: "New projects",
      color: "#B8A3FF",
      subtext: "Created each week (then smashed out of ballparks, probably).",
    },
    {
      number: "40M+",
      label: "Billable hours",
      color: "#D0B2FF",
      subtext: "Logged in 2024. That's 4,566 years of ka-chings.",
    },
  ];

  return (
    <section className="w-full overflow-hidden">
      <div className="h-screen w-full relative">
        {/* Background */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="public/Images/hero_wallpaper.avif"
            alt="FresherBot Career Dashboard"
            className="w-full h-full object-cover brightness-100"
          />
          <div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,#1F1B37_20%,transparent_80%)]" />
          <div className="absolute inset-0 z-10 bg-[linear-gradient(to_top,#4E2A9E_1%,transparent_30%)]" />
          <div className="absolute bottom-0 left-0 w-full h-[20vh] bg-gradient-to-t from-[#4E2A9E] to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative h-full w-full flex items-center">
          <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center">
            {/* Left */}
            <div className="w-full lg:w-1/2 text-left pt-16 z-10">
              <div className="max-w-xl">
                <motion.h1
                  custom={1}
                  initial="hidden"
                  animate={isVisible ? "visible" : "hidden"}
                  variants={fadeUp}
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-white font-['Montserrat',sans-serif]"
                >
                  Building Your Career..? We’ve Got This{" "}
                  <span className="text-[#8F76FF]">Together</span>
                </motion.h1>

                <motion.p
                  custom={2}
                  initial="hidden"
                  animate={isVisible ? "visible" : "hidden"}
                  variants={fadeUp}
                  className="text-lg mb-6 text-white/90 font-['Montserrat',sans-serif] max-w-lg"
                >
                  Career Paths Tailored
                  <span className="text-[#8F76FF] font-medium"> For Freshers</span>, your
                  <span className="text-[#8F76FF] font-medium"> resourcing in check</span>, and your
                  <span className="text-[#8F76FF] font-medium"> profits on point</span>. Finally, a
                  management tool that actually manages.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  custom={3}
                  initial="hidden"
                  animate={isVisible ? "visible" : "hidden"}
                  variants={fadeUp}
                  className="flex flex-col sm:flex-row gap-4 mb-8"
                >
                  <Button
                    size="lg"
                    className="bg-[#8B5CF6] hover:bg-[#7B65E8] text-white px-6 rounded-full font-medium shadow-lg"
                    asChild
                  >
                    <Link to="/get-started">Get started for free</Link>
                  </Button>

<Button
  size="lg"
  className="rounded-full font-medium px-6 py-2 transition-all duration-300 bg-[#7B65E8]/90 text-white border border-[#8F76FF] hover:bg-[#8B5CF6] hover:shadow-md hover:scale-105"
  asChild
>
  <Link to="/book-demo">Book a demo</Link>
</Button>


                </motion.div>

                <motion.p
                  custom={4}
                  initial="hidden"
                  animate={isVisible ? "visible" : "hidden"}
                  variants={fadeUp}
                  className="text-xs text-white/60 font-['Montserrat',sans-serif]"
                >
                  30 DAY TRIAL
                  <br />
                  NO CREDIT CARD REQUIRED
                </motion.p>
              </div>
            </div>

            {/* Right */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={imageAnimation}
              className="w-full lg:w-1/2 h-full relative hidden lg:block"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative bg-[#4E2A9E] w-full py-16">
        <div className="absolute top-0 left-0 w-full h-[40px] bg-gradient-to-b from-[#4E2A9E] to-transparent backdrop-blur-md pointer-events-none" />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h3 className="text-lg text-white mb-12">
              Happy customers. Happier clients. And the least-stressed teams around.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center text-left"
                >
                  <div className="w-full flex flex-col items-center md:items-start">
                    <span
                      className="text-4xl md:text-5xl font-bold mb-1"
                      style={{ color: stat.color }}
                    >
                      {stat.number}
                    </span>
                    <span className="text-white font-medium mb-2">{stat.label}</span>
                    <p className="text-white/70 text-sm max-w-[250px] text-center md:text-left">
                      {stat.subtext}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
