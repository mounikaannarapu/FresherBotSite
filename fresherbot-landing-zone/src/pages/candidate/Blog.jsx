import React, { useEffect } from "react";
import { Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Blog = ({ theme, setTheme }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = "https://www.google.com";
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-black text-black dark:text-white">
      <Navbar theme={theme} setTheme={setTheme} />

      <div className="flex-grow flex flex-col items-center justify-center">
        <div className="text-center bg-white dark:bg-gray-800 p-10 rounded-xl shadow-md">
          <Loader2 className="h-16 w-16 animate-spin text-fresherbot-blue mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-3">Redirecting to our blog</h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">Please wait a moment...</p>
        </div>
      </div>

      <Footer theme={theme} setTheme={setTheme} />
    </div>
  );
};

export default Blog;
