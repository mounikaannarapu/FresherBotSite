import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FeatureSlides = () => {
  const slidesRef = useRef<HTMLDivElement>(null);

  const slides = [
    {
      id: 1,
      title: "Personalized Career Roadmaps",
      description:
        "Custom learning paths tailored to your skills, goals and industry preferences that evolve with your progress.",
      statValue: "93%",
      statLabel:
        "of users achieve their career goals faster with personalized roadmaps",
      color: "text-purple-500",
      ring: "ring-purple-500/50",
    },
    {
      id: 2,
      title: "AI-Powered Skill Assessment",
      description:
        "Our advanced AI analyzes your skills and provides targeted recommendations to close performance gaps.",
      statValue: "85%",
      statLabel:
        "increase in interview success rates with our assessment preparation",
      color: "text-pink-500",
      ring: "ring-pink-500/50",
    },
    {
      id: 3,
      title: "Real-time Industry Insights",
      description:
        "Stay ahead with trending skills and opportunities specific to your target industries and roles.",
      statValue: "12K+",
      statLabel:
        "jobs analyzed monthly to provide the most current market insights",
      color: "text-orange-500",
      ring: "ring-orange-500/50",
    },
    {
      id: 4,
      title: "Practical Projects & Challenges",
      description:
        "Build your portfolio with industry-relevant projects designed by top professionals.",
      statValue: "74%",
      statLabel:
        "of employers say our project portfolios stand out from typical candidates",
      color: "text-indigo-500",
      ring: "ring-indigo-500/50",
    },
    {
      id: 5,
      title: "Direct Employer Connections",
      description:
        "Get matched with companies looking for your exact skill profile and career aspirations.",
      statValue: "9.5K+",
      statLabel:
        "successful placements made through our direct connection platform",
      color: "text-sky-500",
      ring: "ring-sky-500/50",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.isIntersecting
            ? entry.target.classList.add("active")
            : entry.target.classList.remove("active");
        });
      },
      { threshold: 0.7 }
    );

    const currentSlides =
      slidesRef.current?.querySelectorAll(".feature-slide") ?? [];
    currentSlides.forEach((slide) => observer.observe(slide));

    return () => currentSlides.forEach((slide) => observer.unobserve(slide));
  }, []);

  return (
    <div
      className="relative w-full h-full snap-y snap-mandatory overflow-y-auto"
      ref={slidesRef}
    >
      {/* Intro Section */}
      <div className="h-screen w-full flex items-center justify-center snap-start bg-background text-foreground p-4">
        <div className="max-w-4xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Discover FresherBot's{" "}
            <span className="text-primary">Game-Changing Features</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground mb-12"
          >
            Scroll down to explore how our innovative tools transform your
            career journey
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="animate-bounce"
          >
            <ChevronDown className="w-10 h-10 mx-auto text-primary" />
          </motion.div>
        </div>
      </div>

      {/* Slides */}
      {slides.map((slide) => (
        <div
          key={slide.id}
          className="feature-slide h-screen w-full flex items-center snap-start bg-cover bg-center"
          style={{
            backgroundImage: `url(https://via.placeholder.com/1500)`,
          }}
        >
          <div className="w-full h-full backdrop-blur-sm bg-card/80 transition-colors duration-300">
            <div className="container mx-auto px-4 md:px-8 h-full flex items-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-foreground"
                >
                  <h3
                    className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 ${slide.color}`}
                  >
                    {slide.title}
                  </h3>
                  <p className="text-lg text-muted-foreground mb-8">
                    {slide.description}
                  </p>
                  <div className="bg-background p-6 rounded-xl border border-border shadow transition-colors duration-300">
                    <div className="flex gap-4 items-start mb-2">
                      <span className={`text-3xl font-bold ${slide.color}`}>
                        {slide.statValue}
                      </span>
                      <p className="text-muted-foreground">
                        {slide.statLabel}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Visual Circle */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="flex justify-center"
                >
                  <div
                    className={`w-[350px] h-[350px] rounded-full flex items-center justify-center ring-4 ${slide.ring}`}
                  >
                    <div className="w-[250px] h-[250px] rounded-full border-2 border-foreground flex items-center justify-center">
                      <span className={`text-5xl font-bold ${slide.color}`}>
                        0{slide.id}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureSlides;
