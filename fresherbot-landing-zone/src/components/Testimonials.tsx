import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "FresherBot helped me land my first job in tech within just 2 months of completing their program.",
    author: "NTR",
    position: "Software Developer",
    company: "TechCorp",
    stars: 5,
  },
  {
    quote:
      "The training programs are comprehensive and aligned perfectly with industry requirements.",
    author: "Rahul Kumar",
    position: "Data Analyst",
    company: "Analytics Inc.",
    stars: 5,
  },
  {
    quote:
      "As an employer, finding qualified freshers has never been easier. The platform provides great talent.",
    author: "RAM CHARAN",
    position: "HR Manager",
    company: "InnovateTech",
    stars: 5,
  },
  {
    quote:
      "Our college's placement rates improved by 40% after partnering with FresherBot.",
    author: "Dr. SANDEEP REDDY VANGA",
    position: "Placement Director",
    company: "Engineering College",
    stars: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#f6f0ff] dark:bg-[#0f0c24] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300 mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Testimonials
          </motion.span>
          <motion.h2
            className="text-4xl font-bold mb-4 text-gray-900 dark:text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-violet-600 dark:from-purple-400 dark:to-violet-500">
              What People Say
            </span>
          </motion.h2>
          <motion.p
            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Hear from our users about how FresherBot has helped them achieve their goals.
          </motion.p>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2 pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-xl rounded-2xl bg-white dark:bg-[#1d1b36] h-full transition-colors duration-300">
                    <div className="p-8 flex flex-col h-full">
                      <div className="mb-4">
                        {[...Array(testimonial.stars)].map((_, i) => (
                          <Star
                            key={i}
                            className="inline-block h-5 w-5 text-yellow-500 fill-yellow-400 mr-1"
                          />
                        ))}
                      </div>
                      <Quote className="h-10 w-10 text-purple-300 dark:text-purple-500 mb-4" />
                      <p className="text-lg text-gray-800 dark:text-gray-100 flex-grow mb-6">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center mt-auto">
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center text-xl font-bold text-purple-600 dark:text-purple-300 mr-3">
                          {testimonial.author.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {testimonial.author}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {testimonial.position}, {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="flex justify-center mt-8 gap-4">
            <CarouselPrevious className="px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition 
              bg-gradient-to-r from-purple-200 to-violet-300 text-purple-900 
              dark:from-purple-700 dark:to-violet-800 dark:text-white" />
            <CarouselNext className="px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition 
              bg-gradient-to-r from-purple-200 to-violet-300 text-purple-900 
              dark:from-purple-700 dark:to-violet-800 dark:text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
