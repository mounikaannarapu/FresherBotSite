import React, { useEffect, useState, useRef } from "react";
import { Brain, FileText, TrendingUp, Briefcase } from "lucide-react";

const features = [
  {
    title: "AI Interview Coach",
    description:
      "Step into the interview room with confidence. Our AI simulates real interview scenarios, offering instant feedback on your responses, tone, and body language. Improve your skills with personalized tips that transform nerves into success.",
    icon: <Brain className="w-8 h-8 text-indigo-600" />,
    color: "bg-indigo-100",
    benefit: "Turn uncertainty into mastery — practice smarter, not harder.",
  },
  {
    title: "Resume Analyzer",
    description:
      "Your resume is your story. Upload it to get expert, ATS-friendly suggestions that enhance formatting, keyword optimization, and clarity. Stand out in recruiter inboxes and increase callbacks.",
    icon: <FileText className="w-8 h-8 text-pink-600" />,
    color: "bg-pink-100",
    benefit: "Make every word count — your dream job awaits.",
  },
  {
    title: "Career Path Guidance",
    description:
      "Map your journey with tailored learning plans designed around your interests, skills, and goals. Discover courses, certifications, and projects curated to accelerate your growth and keep you ahead in a competitive market.",
    icon: <TrendingUp className="w-8 h-8 text-green-600" />,
    color: "bg-green-100",
    benefit: "Navigate your future with clarity and purpose.",
  },
  {
    title: "Internship Matcher",
    description:
      "Unlock a world of relevant internships and entry-level roles matched precisely to your profile. Get notifications about fresh opportunities from top companies, and start building professional experience that matters.",
    icon: <Briefcase className="w-8 h-8 text-yellow-600" />,
    color: "bg-yellow-100",
    benefit: "Bridge the gap between learning and career success.",
  },
];

const FadeInSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (domRef.current) observer.unobserve(domRef.current);
        }
      },
      { threshold: 0.15 }
    );

    if (domRef.current) observer.observe(domRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-opacity duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {children}
    </div>
  );
};

const ValueCards: React.FC = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-20 px-6">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
  Your <span className="text-indigo-600 dark:text-indigo-400">Career Journey</span> Starts Here —  
  <span className="block mt-2 text-indigo-700 dark:text-indigo-400">Master the Skills, Build the Future</span>
</h2>

        <p className="text-gray-700 dark:text-gray-300 max-w-xl mx-auto text-lg font-medium">
          Whether you’re just starting out or sharpening your skills, follow our step-by-step career toolkit designed to empower and guide you.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical timeline line */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full border-l-4 border-indigo-300 dark:border-indigo-600"></div>

        {/* Cards */}
        <div className="space-y-16">
          {features.map(({ title, description, icon, benefit, color }, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <FadeInSection key={idx}>
                <div
                  className={`flex flex-col md:flex-row items-center md:justify-${isLeft ? "start" : "end"} relative`}
                >
                  {/* Numbered badge */}
                  <div className="hidden md:flex flex-col items-center absolute left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 dark:bg-indigo-500 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                      {idx + 1}
                    </div>
                    <div className="w-1 h-12 bg-indigo-300 dark:bg-indigo-600"></div>
                  </div>

                  {/* Card */}
                  <div
                    className={`max-w-md p-8 rounded-3xl shadow-lg ${color} dark:bg-opacity-20 dark:bg-white flex flex-col space-y-4 md:mx-8`}
                    style={{ order: isLeft ? 1 : 2 }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-3 rounded-full bg-white dark:bg-gray-900 shadow-md">
                        {icon}
                      </div>
                      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                        {title}
                      </h3>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{description}</p>
                    <p className="mt-auto text-indigo-700 dark:text-indigo-400 font-semibold italic">
                      {benefit}
                    </p>
                  </div>

                  {/* Spacer for alignment on right side */}
                  <div
                    className="hidden md:block w-1/2"
                    style={{ order: isLeft ? 2 : 1 }}
                  ></div>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueCards;
