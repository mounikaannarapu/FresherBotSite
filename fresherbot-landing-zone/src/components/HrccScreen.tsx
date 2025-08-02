import React, { useState } from 'react';
import { ArrowRight, Waves } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '/Images/tech.webp';

const testimonials = [
  {
    id: 1,
    category: "LARGE ENTERPRISE",
    quote: "By leveraging Jira and Confluence for automated reporting, we're saving over 800 hours and $500k per year in management consulting costs.",
    name: "Wais Mojaddidi",
    title: "Director of Agile Delivery, Global E-commerce, Royal Caribbean",
    image: logo,
    company: "Hrcc1"
  },
  {
    id: 2,
    category: "AUTOMOTIVE EXCELLENCE",
    quote: "The implementation of our digital transformation strategy has resulted in a 45% increase in customer satisfaction scores across all dealerships.",
    name: "Elena Schmidt",
    title: "Head of Digital Innovation, Mercedes-Benz Global",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
    company: "Hrcc2"
  },
  {
    id: 3,
    category: "GAMING & METAVERSE",
    quote: "Our partnership has enabled us to scale our virtual experiences platform, reaching over 50 million daily active users worldwide.",
    name: "David Chen",
    title: "VP of Platform Engineering, Roblox",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
    company: "Hrcc3"
  }
];

const Hrccs = [
  {
    name: "Hrcc1",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/2048px-Mercedes-Logo.svg.png"
  },
  {
    name: "Hrcc2",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Roblox_player_icon_black.svg/1200px-Roblox_player_icon_black.svg.png"
  },
  {
    name: "Hrcc3",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Royal_Caribbean_International_Logo.svg/2560px-Royal_Caribbean_International_Logo.svg.png"
  },
  { name: "Hrcc4", logo: "" },
  { name: "Hrcc5", logo: "" },
  { name: "Hrcc6", logo: "" },
  { name: "Hrcc7", logo: "" }
];

function HrccScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index: number) => setCurrentIndex(index);

  const selectCompanyTestimonial = (companyName: string) => {
    const index = testimonials.findIndex((t) => t.company === companyName);
    if (index !== -1) goToSlide(index);
  };

  return (
    <div>
      {/* Section Heading */}
      <div className="text-center mb-16 mt-16">
        <motion.span
          className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300 mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          HRCC Network
        </motion.span>

        <motion.h2
          className="text-4xl font-bold mb-4 text-black dark:text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-violet-600">
            What People Say
          </span>
        </motion.h2>

        <motion.p
          className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Hear from our users about how FresherBot has helped them achieve their goals.
        </motion.p>
      </div>

      {/* Skewed Overlay */}
      <div className="relative">
        <div className="absolute top-0 left-0 w-full h-24 bg-white dark:bg-gray-900 transform -skew-y-6 origin-top z-10" />

        {/* Testimonial Section */}
        <div className="bg-gradient-to-b from-[#2e1f5f] via-[#3b2673] to-[#4b298d] text-white dark:from-[#1a132f] dark:via-[#221945] dark:to-[#2c1e5d] relative overflow-hidden z-0 pt-32">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
              {/* Image Section */}
              <div className="relative w-full lg:w-1/2">
                <div className="relative">
                  <div className="absolute inset-0 bg-purple-400 dark:bg-purple-700 rounded-full transform -translate-y-4 blur-md" />
                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-200 dark:bg-purple-800 transform translate-x-1/4 translate-y-1/4 z-0 blur-sm" />

                  <img
                    src={testimonials[currentIndex].image}
                    alt="Executive Portrait"
                    className="relative z-10 w-full h-[400px] object-cover rounded-t-full transition-opacity duration-500 shadow-2xl"
                  />

                  <div className="absolute bottom-0 right-0 transform translate-x-1/4 translate-y-1/2 z-20 text-white">
                    <Waves size={64} className="rotate-12 text-purple-300 dark:text-purple-500" />
                  </div>
                </div>
              </div>

              {/* Text Section */}
              <div className="w-full lg:w-1/2 space-y-10">
                <div className="uppercase text-sm font-semibold text-purple-300 tracking-wider">
                  {testimonials[currentIndex].category}
                </div>

                <blockquote className="text-2xl lg:text-xl pt-10 font-medium leading-snug text-purple-100 dark:text-purple-200">
                  "{testimonials[currentIndex].quote}"
                </blockquote>

                <div className="space-y-2">
                  <div className="text-xl font-bold text-white dark:text-white">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-purple-200 dark:text-purple-400">
                    {testimonials[currentIndex].title}
                  </div>
                </div>

                <a
                  href="#"
                  className="inline-flex items-center space-x-2 text-purple-200 dark:text-purple-300 hover:text-white transition-colors font-medium"
                >
                  <span>Read the full case study</span>
                  <ArrowRight size={20} />
                </a>
              </div>
            </div>

            {/* Logos */}
            <div className="mt-16 pt-8 border-t border-white/20 dark:border-white/30">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center">
                {Hrccs.map((company, index) => (
                  <button
                    key={index}
                    onClick={() => selectCompanyTestimonial(company.name)}
                    className={`h-12 flex items-center justify-center transition-opacity duration-300 ${
                      testimonials.some((t) => t.company === company.name)
                        ? 'opacity-100 hover:opacity-75 cursor-pointer'
                        : 'opacity-40 cursor-not-allowed'
                    }`}
                  >
                    {company.name && (
                      <div className="h-8 bg-purple-100 dark:bg-purple-800 text-purple-700 dark:text-purple-300 rounded font-semibold text-sm flex items-center justify-center w-full">
                        {company.name}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center items-center gap-4 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex
                      ? 'bg-purple-400'
                      : 'bg-white/30 dark:bg-white/20 hover:bg-white/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HrccScreen;
