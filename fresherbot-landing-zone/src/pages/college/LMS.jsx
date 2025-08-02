import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Users, BookOpen, Video, BarChart4 } from "lucide-react";

const LMS = () => {
  const lmsFeatures = [
    { text: "Customizable course content", icon: BookOpen },
    { text: "Interactive learning modules", icon: Users },
    { text: "Assessment creation and grading", icon: CheckCircle },
    { text: "Student progress tracking", icon: BarChart4 },
    { text: "Attendance management", icon: Users },
    { text: "Assignment submission and feedback", icon: BookOpen },
    { text: "Discussion forums", icon: Users },
    { text: "Video conferencing integration", icon: Video },
    { text: "Mobile-responsive design", icon: Users },
    { text: "Analytics dashboard", icon: BarChart4 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800 dark:bg-gray-900 dark:text-white transition-colors">
      <Navbar />
      <main className="flex-grow pt-24 container mx-auto px-4 py-12 mt-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-cyan-700 dark:text-cyan-400">
            Learning Management System
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            Transform your educational institution with our comprehensive Learning Management System.
            Designed specifically for colleges and universities, our LMS streamlines course delivery,
            assessment, and student engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">Why Choose FresherBot LMS?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lmsFeatures.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <feature.icon className="h-5 w-5 text-fresherbot-green mr-2 mt-0.5" />
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="mb-6">
              Explore how our LMS can transform your institution's teaching and learning experience.
            </p>
            <div className="flex flex-col space-y-4">
              <Button className="bg-fresherbot-blue hover:bg-fresherbot-lightBlue shadow-md transition-all">
                Book a Free Demo
              </Button>
              <Button
                variant="outline"
                className="border-2 border-fresherbot-blue hover:bg-fresherbot-blue/10 dark:border-fresherbot-blue transition-all"
              >
                Company-Specific Assessments
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full mb-16">
          <TabsList className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            <TabsTrigger
              value="overview"
              className="tab-button px-4 py-2 rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:shadow-sm transition-all"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="company-assessments"
              className="tab-button px-4 py-2 rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:shadow-sm transition-all"
            >
              Company-Specific Assessments
            </TabsTrigger>
            <TabsTrigger
              value="demo"
              className="tab-button px-4 py-2 rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:shadow-sm transition-all"
            >
              Book a Demo
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-4">Complete Educational Platform</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Our LMS provides a comprehensive solution for educational institutions to manage all aspects
                  of the learning process. From content delivery to assessment and analytics, we've got you covered.
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  The platform is highly customizable to meet the specific needs of your institution,
                  whether you're a small college or a large university with multiple departments.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-4">Enhanced Student Engagement</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  With interactive features like discussion forums, live sessions, and multimedia content support,
                  our LMS helps improve student engagement and participation.
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  Students can access course materials anytime, anywhere, and from any device,
                  making learning more flexible and accessible.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="company-assessments">
            <div>
              <h3 className="text-xl font-bold mb-4">Company-Specific Assessments</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Prepare your students for the job market with assessments designed in collaboration with leading
                companies across various industries.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[...["Technical", "Aptitude", "Domain"]].map((type, idx) => (
                  <Card key={idx} className="bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all">
                    <CardHeader>
                      <CardTitle>{type} Assessments</CardTitle>
                      <CardDescription>
                        {type === "Technical"
                          ? "Customized coding and technical knowledge tests"
                          : type === "Aptitude"
                          ? "Logical reasoning and quantitative ability tests"
                          : "Industry-specific knowledge evaluations"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-300">
                        {type === "Technical"
                          ? "Assessments designed by tech companies to evaluate programming skills, problem-solving abilities, and technical knowledge."
                          : type === "Aptitude"
                          ? "Standard aptitude assessments used by companies during recruitment to evaluate analytical skills."
                          : "Specialized assessments for finance, marketing, and other domains based on industry standards."}
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full bg-fresherbot-blue hover:bg-fresherbot-lightBlue shadow-sm">
                        Learn More
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="demo">
            <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-4">Book a Free Demo</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Experience the power of our LMS firsthand with a personalized demonstration tailored to your institution's needs.
              </p>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {["name", "email"].map((field, idx) => (
                    <div key={idx}>
                      <label htmlFor={field} className="block text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                        {field}
                      </label>
                      <input
                        type={field === "email" ? "email" : "text"}
                        id={field}
                        className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-fresherbot-blue focus:ring focus:ring-fresherbot-blue focus:ring-opacity-50 p-2 border bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder={`Your ${field.charAt(0).toUpperCase() + field.slice(1)}`}
                      />
                    </div>
                  ))}
                </div>

                {[
                  { id: "institution", label: "Institution Name" },
                  { id: "phone", label: "Phone Number" },
                ].map(({ id, label }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      {label}
                    </label>
                    <input
                      type="text"
                      id={id}
                      className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-fresherbot-blue focus:ring focus:ring-fresherbot-blue focus:ring-opacity-50 p-2 border bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder={`Your ${label}`}
                    />
                  </div>
                ))}

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Additional Information
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-fresherbot-blue focus:ring focus:ring-fresherbot-blue focus:ring-opacity-50 p-2 border bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Tell us about your specific requirements..."
                  ></textarea>
                </div>

                <div>
                  <Button type="submit" className="w-full bg-fresherbot-blue hover:bg-fresherbot-lightBlue shadow-md">
                    Request Demo
                  </Button>
                </div>
              </form>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "VIT University",
                quote:
                  "The FresherBot LMS has revolutionized how we deliver online courses. Our students love the interactive features, and our faculty appreciates the ease of content management and grading.",
                author: "Dr. Rajesh Kumar, Director of E-Learning",
              },
              {
                title: "SRM Institute of Technology",
                quote:
                  "The company-specific assessments have significantly improved our placement rates. Students are better prepared for interviews and technical tests conducted by companies.",
                author: "Prof. Anita Desai, Placement Coordinator",
              },
              {
                title: "BITS Pilani",
                quote:
                  "We've seen a 40% increase in student engagement since implementing the FresherBot LMS. The analytics dashboard provides valuable insights for continuous improvement.",
                author: "Dr. Suresh Menon, Dean of Academics",
              },
            ].map((story, idx) => (
              <Card key={idx} className="bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all">
                <CardHeader>
                  <CardTitle>{story.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">{story.quote}</p>
                </CardContent>
                <CardFooter>
                  <p className="text-sm text-gray-500 dark:text-gray-400">- {story.author}</p>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LMS;
