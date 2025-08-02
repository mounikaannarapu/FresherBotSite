import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/ui/tabs";
import {
  Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CalendarClock, MapPin, Banknote, CheckCircle2, BookmarkCheck, Clock,
} from "lucide-react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

const Internships = ({ theme, setTheme }) => {
  const [activeTab, setActiveTab] = useState("long-term");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.title = "Internships - FresherBot";
  }, []);

  const longTermInternships = [/* ... same as before ... */];
  const shortTermInternships = [/* ... same as before ... */];
  const apsceInternships = [/* ... same as before ... */];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const renderInternships = (internships) => (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
      }}
    >
      {internships.map((internship) => (
        <motion.div key={internship.id} variants={fadeIn}>
          <Card className="hover:shadow-lg transition-shadow overflow-hidden h-full flex flex-col bg-white dark:bg-gray-900 text-black dark:text-white">
            <div className="h-40 overflow-hidden">
              <img
                src={internship.image}
                alt={`${internship.title} at ${internship.company}`}
                className="w-full h-full object-cover"
              />
            </div>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{internship.title}</CardTitle>
                  <CardDescription className="mt-2 text-gray-600 dark:text-gray-400">
                    {internship.company}
                  </CardDescription>
                </div>
                {internship.apsce && (
                  <Badge className="bg-fresherbot-green">
                    <BookmarkCheck className="h-3 w-3 mr-1" /> APSCHE
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="space-y-2">
                <p className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-gray-500" /> {internship.location}
                </p>
                <p className="flex items-center">
                  <CalendarClock className="h-4 w-4 mr-2 text-gray-500" /> {internship.duration}
                </p>
                <p className="flex items-center">
                  <Banknote className="h-4 w-4 mr-2 text-gray-500" /> {internship.stipend}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {internship.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">{tag}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-fresherbot-blue hover:bg-fresherbot-lightBlue">
                Apply Now
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="flex-grow pt-16 container mx-auto px-4 py-12 mt-12">
        <div className="bg-gradient-to-r from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl mb-10 shadow-sm">
          <h1 className="text-4xl font-bold mb-4 text-fresherbot-blue">Internship Opportunities</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            Find the perfect internship opportunity to kickstart your career. We offer a wide range
            of internships across various domains and durations.
          </p>

          {mounted && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 text-center">
              <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm">
                <p className="text-3xl font-bold text-fresherbot-blue mb-1">
                  <CountUp end={250} duration={2.5} />+
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Active Internships</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm">
                <p className="text-3xl font-bold text-fresherbot-blue mb-1">
                  <CountUp end={120} duration={2.5} />+
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Partner Companies</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm">
                <p className="text-3xl font-bold text-fresherbot-blue mb-1">
                  <CountUp end={45} duration={2.5} />+
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">APSCHE Approved</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm">
                <p className="text-3xl font-bold text-fresherbot-blue mb-1">
                  <CountUp end={5000} duration={2.5} />+
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Students Placed</p>
              </div>
            </div>
          )}
        </div>

        <Tabs defaultValue="long-term" onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-blue-50 dark:bg-gray-800 p-1 rounded-lg">
            <TabsTrigger
              value="long-term"
              className="flex items-center data-[state=active]:bg-fresherbot-blue data-[state=active]:text-white rounded-md"
            >
              <CalendarClock className="h-4 w-4 mr-2" /> Long-term
            </TabsTrigger>
            <TabsTrigger
              value="short-term"
              className="flex items-center data-[state=active]:bg-fresherbot-blue data-[state=active]:text-white rounded-md"
            >
              <Clock className="h-4 w-4 mr-2" /> Short-term
            </TabsTrigger>
            <TabsTrigger
              value="apsche"
              className="flex items-center data-[state=active]:bg-fresherbot-blue data-[state=active]:text-white rounded-md"
            >
              <CheckCircle2 className="h-4 w-4 mr-2" /> APSCHE Approved
            </TabsTrigger>
          </TabsList>

          <TabsContent value="long-term">{renderInternships(longTermInternships)}</TabsContent>
          <TabsContent value="short-term">{renderInternships(shortTermInternships)}</TabsContent>
          <TabsContent value="apsche">
            <div className="mb-6 p-6 bg-blue-50 dark:bg-gray-800 rounded-lg">
              <h2 className="text-xl font-semibold mb-2 flex items-center">
                <CheckCircle2 className="h-5 w-5 mr-2 text-fresherbot-green" />
                APSCHE Approved Internships
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                These internships are officially approved by the Andhra Pradesh State Council of Higher Education (APSCHE)
                and can be counted towards your academic credits.
              </p>
            </div>
            {renderInternships(apsceInternships)}
          </TabsContent>
        </Tabs>
      </main>
      <Footer theme={theme} setTheme={setTheme} />
    </div>
  );
};

export default Internships;
