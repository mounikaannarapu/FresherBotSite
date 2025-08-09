import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BuiltForStudents: React.FC = () => {
  return (
    <>
      <Navbar />

      <h1 className="text-4xl md:text-5xl font-extrabold mt-20 mb-6 text-center text-gray-800 dark:text-white max-w-6xl mx-auto px-4">
        Built For Students
      </h1>

      <p className="text-lg md:text-xl mb-10 leading-relaxed text-gray-600 dark:text-gray-300 max-w-3xl mx-auto px-4 text-center">
        At <span className="text-[#8B5CF6] font-semibold">FresherBot</span>, we understand the
        challenges students face when preparing for the professional world. Our platform is
        designed to streamline workflows, enhance learning experiences, and provide hands-on
        tools tailored just for you.
      </p>

      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white max-w-3xl mx-auto px-4">
        Why Choose FresherBot?
      </h2>

      <ul className="list-disc list-inside space-y-3 text-gray-800 dark:text-gray-200 text-lg max-w-3xl mx-auto px-4 mb-10">
        <li>Interactive tutorials and project-based learning.</li>
        <li>Secure collaboration tools for student teams and mentors.</li>
        <li>Real-time analytics to track your progress.</li>
        <li>Access to industry-specific training and resources.</li>
        <li>Supportive community to help you stay motivated.</li>
      </ul>

      <div className="text-center mb-20">
        <Link
          to="/register"
          className="inline-block bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-bold py-3 px-8 rounded-lg shadow-md transition duration-300"
        >
          Join Now
        </Link>
      </div>

      <Footer />
    </>
  );
};

export default BuiltForStudents;
