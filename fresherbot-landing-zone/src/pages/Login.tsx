// src/pages/Login.tsx
import React from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

interface LoginProps {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
}

const Login: React.FC<LoginProps> = ({ theme, setTheme }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800 dark:bg-gray-900 dark:text-white font-sans transition-colors duration-300">
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="flex-grow pt-20 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-300 dark:border-gray-700 transition-shadow duration-300 hover:shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome Back</h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              Log in to your <span className="text-[#8B5CF6] font-semibold">FresherBot</span> account
            </p>
          </div>

          <form className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                className="mt-1 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-[#8B5CF6] hover:underline font-semibold"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                className="mt-1 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <Button className="w-full py-2 px-4 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold rounded-md shadow-md transition ease-in-out duration-150">
              Sign in
            </Button>
          </form>

          <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
            Don’t have an account?{" "}
            <Link to="/register" className="text-[#8B5CF6] hover:underline font-semibold">
              Register
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
