// src/pages/college/CRT.tsx

import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, BarChart, Building } from "lucide-react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

type Props = {
  theme: string;
  setTheme: (theme: string) => void;
};

const CRT: React.FC<Props> = ({ theme, setTheme }) => {
  useEffect(() => {
    document.title = "Campus Recruitment Training - FresherBot";
  }, []);

  const crtModules = [
    {
      id: 1,
      title: "Aptitude Training",
      description: "Comprehensive preparation for quantitative aptitude, logical reasoning, and verbal ability tests.",
      features: [
        "Practice tests with company-specific patterns",
        "Time management strategies",
        "Video tutorials for complex topics",
        "Regular mock tests"
      ]
    },
    {
      id: 2,
      title: "Technical Training",
      description: "Domain-specific training for programming, data structures, algorithms, and other technical subjects.",
      features: [
        "Hands-on coding sessions",
        "Industry-relevant projects",
        "Expert-led workshops",
        "Technical assessment preparation"
      ]
    },
    {
      id: 3,
      title: "Soft Skills Development",
      description: "Essential communication and interpersonal skills training required for corporate success.",
      features: [
        "Group discussion practice",
        "Interview preparation",
        "Business communication",
        "Personality development"
      ]
    },
    {
      id: 4,
      title: "HR Interview Preparation",
      description: "Comprehensive preparation for HR rounds with mock interviews and feedback sessions.",
      features: [
        "Common HR questions and answers",
        "Resume building workshops",
        "Body language training",
        "Stress interview practice"
      ]
    }
  ];

  const statistics = [
    { value: 85, suffix: "%", label: "Placement Rate", icon: <GraduationCap className="h-6 w-6 text-fresherbot-blue" /> },
    { value: 200, suffix: "+", label: "Partner Companies", icon: <Building className="h-6 w-6 text-fresherbot-blue" /> },
    { value: 50000, suffix: "+", label: "Students Trained", icon: <Users className="h-6 w-6 text-fresherbot-blue" /> },
    { value: 300, suffix: "+", label: "College Partners", icon: <BarChart className="h-6 w-6 text-fresherbot-blue" /> }
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="flex-grow pt-16 container mx-auto px-4 py-12 mt-12">
        <div className="mb-12 bg-gradient-to-r from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl shadow-sm">
          <h1 className="text-4xl font-bold mb-4 text-fresherbot-blue dark:text-white">
            Campus Recruitment Training (CRT)
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            Prepare your students for successful campus placements with our comprehensive Campus Recruitment Training program.
            Our industry-aligned training modules help students build the skills that employers are looking for.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
        >
          {statistics.map((stat, index) => (
            <motion.div key={index} variants={fadeIn}>
              <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-6 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="inline-flex p-3 bg-blue-50 dark:bg-gray-700 rounded-full mb-4">
                  {stat.icon}
                </div>
                <p className="text-4xl font-bold text-fresherbot-blue dark:text-white">
                  <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                </p>
                <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-fresherbot-blue dark:text-white">Our CRT Program</h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
          >
            {crtModules.map((module) => (
              <motion.div key={module.id} variants={fadeIn}>
                <Card className="dark:bg-gray-800 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle>{module.title}</CardTitle>
                    <CardDescription>{module.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h3 className="font-medium mb-2">Key Components:</h3>
                    <ul className="space-y-1">
                      {module.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <div className="h-1.5 w-1.5 rounded-full bg-fresherbot-blue mr-2"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-fresherbot-blue dark:text-white">Program Timeline</h2>
          <div className="relative border-l-2 border-fresherbot-blue pl-8 space-y-12">
            {[
              {
                phase: "Phase 1: Foundation Building",
                duration: "4 weeks",
                desc: "Focus on fundamental concepts in aptitude, logical reasoning, and verbal ability. Introduction to technical subjects relevant to the students' domains."
              },
              {
                phase: "Phase 2: Skill Enhancement",
                duration: "6 weeks",
                desc: "Deep dive into advanced topics, hands-on projects, and regular practice tests. Introduction to soft skills training and interview preparation."
              },
              {
                phase: "Phase 3: Mock Assessments",
                duration: "2 weeks",
                desc: "Full-length mock tests simulating actual company assessment patterns. Group discussion and mock interview sessions with detailed feedback."
              },
              {
                phase: "Phase 4: Company-Specific Preparation",
                duration: "Ongoing",
                desc: "Targeted preparation for specific companies visiting the campus. Company-specific mock tests and interview preparation."
              }
            ].map((item, i) => (
              <div key={i}>
                <div className="absolute -left-3 mt-1.5">
                  <div className="h-6 w-6 rounded-full border-2 border-fresherbot-blue bg-white dark:bg-gray-900 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-fresherbot-blue"></div>
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-bold">{item.phase}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">{item.duration}</p>
                  <p className="mt-2">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="bg-fresherbot-blue text-white p-8 rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Partner with Us</h2>
            <p className="text-lg mb-6">
              Enhance your students' placement opportunities with our proven Campus Recruitment Training program.
              Let's work together to prepare your students for successful careers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-fresherbot-blue hover:bg-gray-100">
                Schedule a Meeting
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                Request Brochure
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
      <Footer theme={theme} setTheme={setTheme} />
    </div>
  );
};

export default CRT;
