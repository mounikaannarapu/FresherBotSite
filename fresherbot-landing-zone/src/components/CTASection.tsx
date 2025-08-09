"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";

const CTASection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email is invalid";
    if (!formData.phone.trim()) errs.phone = "Phone is required";
    else if (!/^\d{10,15}$/.test(formData.phone)) errs.phone = "Phone number is invalid";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "" });
      setErrors({});
    }, 1500);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#f3ecff] via-[#f7f5ff] to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-purple-600 dark:text-purple-400 transition-colors duration-300">
              Ready to Transform Your Career Journey?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-8 transition-colors duration-300">
              Join thousands of successful professionals who have accelerated their careers with FresherBot's proven programs and placement assistance.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Access to premium job opportunities",
                "Industry-recognized certification",
                "Personal career counseling",
                "Lifetime learning resources",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex items-center"
                >
                  <CheckCircle className="h-5 w-5 text-purple-600 dark:text-purple-400 mr-3 flex-shrink-0 transition-colors duration-300" />
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-md px-6 py-6 text-lg shadow-lg hover:from-purple-700 hover:to-indigo-600 transition-colors duration-300"
                asChild
              >
                <Link to="/register">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-purple-600 text-purple-600 hover:bg-purple-100 dark:hover:bg-purple-900 rounded-md px-6 py-6 text-lg transition-colors duration-300"
                asChild
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 relative"
          >
            <div className="bg-white dark:bg-gray-900 border border-purple-100 dark:border-purple-700 rounded-xl overflow-hidden shadow-xl transition-colors duration-300">
              <div className="p-6 border-b border-purple-100 dark:border-purple-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-purple-400 transition-colors duration-300">
                  Quick Registration
                </h3>
              </div>
              <div className="p-6">
                {submitted ? (
                  <div className="text-green-600 dark:text-green-400 text-center font-semibold text-lg transition-colors duration-300">
                    Thank you for registering! We will contact you soon.
                  </div>
                ) : (
                  <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        className={`w-full bg-white dark:bg-gray-800 border rounded-md p-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-purple-600 transition-colors duration-300 ${
                          errors.name ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        aria-invalid={!!errors.name}
                        aria-describedby="name-error"
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="text-red-500 text-sm mt-1 transition-colors duration-300"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        className={`w-full bg-white dark:bg-gray-800 border rounded-md p-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-purple-600 transition-colors duration-300 ${
                          errors.email ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        aria-invalid={!!errors.email}
                        aria-describedby="email-error"
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="text-red-500 text-sm mt-1 transition-colors duration-300"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        className={`w-full bg-white dark:bg-gray-800 border rounded-md p-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-purple-600 transition-colors duration-300 ${
                          errors.phone ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                        placeholder="Your phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        aria-invalid={!!errors.phone}
                        aria-describedby="phone-error"
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="text-red-500 text-sm mt-1 transition-colors duration-300"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-md py-3 text-lg shadow-lg hover:from-purple-700 hover:to-indigo-600 transition-colors duration-300"
                      disabled={loading}
                    >
                      {loading ? "Registering..." : "Register Now"}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
