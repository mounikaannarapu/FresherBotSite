// src/components/Navbar.tsx

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useRef } from "react";
import { Menu } from "lucide-react";
import logo from "/Images/fresherbotlogo.png";
import { motion, Variants } from "framer-motion";
import {
  FaLaptopCode, FaUsers, FaCubes, FaChartLine,
  FaCube, FaDraftingCompass, FaTasks, FaChartPie
} from "react-icons/fa";
import React from "react";
import ThemeToggle from "./ThemeToggle"; // ✅ Import added

interface NavbarProps {
  theme: "light" | "dark";
  setTheme: React.Dispatch<React.SetStateAction<"light" | "dark">>;
}

const Navbar: React.FC<NavbarProps> = ({ theme, setTheme }) => {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);

  const dropdownItems = [
    { icon: <FaLaptopCode className="text-purple-400 text-xl" />, title: "Built For Students", description: "Streamline workflows and collaborate securely with your IT clients" },
    { icon: <FaUsers className="text-purple-500 text-xl" />, title: "Solving Colleges", description: "Deliver client projects on time and within budget" },
    { icon: <FaCubes className="text-purple-600 text-xl" />, title: "Tech-Tutorials", description: "Collaborate across departments to build better products" },
    { icon: <FaChartLine className="text-purple-400 text-xl" />, title: "Manage Students Analytics", description: "Manage creative projects and client relationships smoothly" },
  ];

  const productDropdownItems = [
    { icon: <FaCube className="text-purple-400 text-xl" />, title: "Read our blog", description: "AI-powered resume screening and job matching." },
    { icon: <FaDraftingCompass className="text-purple-500 text-xl" />, title: "Placement Gateway Program", description: "Build beautiful and professional resumes in minutes." },
    { icon: <FaTasks className="text-purple-600 text-xl" />, title: "Industry Specific Training", description: "Keep your job search and applications organized." },
    { icon: <FaChartPie className="text-purple-400 text-xl" />, title: "Skill AI Lab", description: "Track your application performance and insights." },
  ];

  const navAnimation: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: [0.42, 0, 0.58, 1] as [number, number, number, number],
      },
    },
  };

  const handleHover = (menu: string) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setHoveredMenu(menu);
  };

  const handleLeave = () => {
    hoverTimeout.current = setTimeout(() => setHoveredMenu(null), 200);
  };

  const renderDropdown = (items: any[], offsetClass: string) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className={`absolute top-full ${offsetClass} mt-2 w-[600px] bg-white text-black shadow-lg rounded-xl p-5 grid grid-cols-2 gap-4 z-50`}
    >
      {items.map((item, idx) => (
        <div key={idx} className="flex gap-3 items-start hover:bg-gray-100 p-3 rounded-lg cursor-pointer transition">
          <div className="mt-1">{item.icon}</div>
          <div>
            <h4 className="font-semibold text-sm">{item.title}</h4>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </div>
        </div>
      ))}
    </motion.div>
  );

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={navAnimation}
      className="w-full py-4 fixed top-0 left-0 right-0 z-50 bg-[#6B21A8] shadow-md"
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="FresherBot Logo" className="h-8" />
        </Link>

        {isMobile ? (
          <>
            <Button variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} className="text-purple-400">
              <Menu className="h-6 w-6" />
            </Button>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute top-16 right-0 left-0 bg-[#6B21A8] py-4 px-6 shadow-lg"
              >
                <div className="flex flex-col space-y-3 text-purple-400">
                  <Link to="/why-fresherbot">Why FresherBot</Link>
                  <Link to="/product">Product</Link>
                  <Link to="/compare-us">Compare Us</Link>
                  <div className="pt-3 border-t border-purple-700">
                    <div className="flex items-center gap-3">
                      {/* ✅ Theme Toggle in mobile */}
                      <ThemeToggle theme={theme} setTheme={setTheme} />
                      <Button className="flex-1 bg-purple-700 text-white" asChild><Link to="/login">Login</Link></Button>
                      <Button className="flex-1 bg-purple-600 text-white" asChild><Link to="/register">Register</Link></Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        ) : (
          <div className="flex items-center space-x-8 relative">
            <div onMouseEnter={() => handleHover("why")} onMouseLeave={handleLeave} className="relative">
              <Link to="/why-fresherbot" className="text-violet-100 font-semibold hover:text-purple-300">Why FresherBot</Link>
              {hoveredMenu === "why" && renderDropdown(dropdownItems, "-left-[560px]")}
            </div>
            <div onMouseEnter={() => handleHover("product")} onMouseLeave={handleLeave} className="relative">
              <Link to="/product" className="text-violet-100 font-semibold hover:text-purple-300">Product</Link>
              {hoveredMenu === "product" && renderDropdown(productDropdownItems, "-left-[600px]")}
            </div>
            <Link to="/compare-us" className="text-violet-100 font-semibold hover:text-purple-300">Compare Us</Link>

            {/* ✅ Theme Toggle in desktop */}
            <ThemeToggle theme={theme} setTheme={setTheme} />

            <Button variant="ghost" className="text-violet-100 font-semibold hover:text-purple-300" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button variant="ghost" className="text-violet-100 font-semibold hover:text-purple-300" asChild>
              <Link to="/register">Register</Link>
            </Button>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
