import React from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Link } from "react-router-dom";

const Register: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800 dark:bg-gray-900 dark:text-white font-sans transition-colors duration-300">
      <Navbar />
      <main className="flex-grow pt-20 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-300 dark:border-gray-700 transition-shadow duration-300 hover:shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Create Your Account
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              Join{" "}
              <span className="text-[#8B5CF6] font-semibold">FresherBot</span>{" "}
              and kickstart your career journey.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Label
                  htmlFor="firstName"
                  className="text-sm font-medium text-gray-800 dark:text-gray-200"
                >
                  First Name
                </Label>
                <Input
                  id="firstName"
                  placeholder="John"
                  required
                  className="mt-1 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <Label
                  htmlFor="lastName"
                  className="text-sm font-medium text-gray-800 dark:text-gray-200"
                >
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  placeholder="Doe"
                  required
                  className="mt-1 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-800 dark:text-gray-200"
              >
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                className="mt-1 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-800 dark:text-gray-200"
              >
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                className="mt-1 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                I am a:
              </span>
              <RadioGroup
                defaultValue="candidate"
                className="flex flex-wrap gap-x-6 gap-y-3 mt-2 text-gray-800 dark:text-white"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="candidate"
                    id="candidate"
                    className="border-[#8B5CF6]"
                  />
                  <Label htmlFor="candidate" className="text-sm">
                    Candidate
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="employer"
                    id="employer"
                    className="border-[#8B5CF6]"
                  />
                  <Label htmlFor="employer" className="text-sm">
                    Employer
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="college"
                    id="college"
                    className="border-[#8B5CF6]"
                  />
                  <Label htmlFor="college" className="text-sm">
                    College
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                className="border-[#8B5CF6] text-[#8B5CF6]"
              />
              <Label
                htmlFor="terms"
                className="text-sm text-gray-600 dark:text-gray-300"
              >
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="text-[#8B5CF6] hover:underline font-semibold"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="text-[#8B5CF6] hover:underline font-semibold"
                >
                  Privacy Policy
                </Link>
                .
              </Label>
            </div>

            <Button className="w-full py-2 px-4 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold rounded-md shadow-md transition ease-in-out duration-150">
              Create Account
            </Button>
          </form>

          <div className="text-center text-sm text-gray-600 dark:text-gray-300 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#8B5CF6] hover:underline font-semibold"
            >
              Log in
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Register;
