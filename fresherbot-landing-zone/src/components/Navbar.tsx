import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "/Images/fresherbotlogo.png";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  FaLaptopCode,
  FaUsers,
  FaCube,
  FaDraftingCompass,
  FaTasks,
  FaUserCircle,
  FaSignInAlt,
  FaUserPlus,
  FaBrain,
  FaFileAlt,
  FaChartLine,
  FaBriefcase,
  FaCommentDots,
} from "react-icons/fa";
import React from "react";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "@/context/ThemeContext";

const Navbar: React.FC = () => {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);
  const { theme } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const userName = "John";

  const whyFresherbotItems = [
    { icon: <FaLaptopCode className="text-purple-500 text-lg" />, title: "Built For Students", description: "AI-powered prep for every interview", link: "/built-for-students" },
    { icon: <FaUsers className="text-purple-600 text-lg" />, title: "Solving Colleges", description: "Tools for campus placement success", link: "/solving-colleges" },
    { icon: <FaBrain className="text-purple-400 text-lg" />, title: "AI Interview Coach", description: "Mock interviews with instant feedback", link: "/ai-interview-coach" },
    { icon: <FaCommentDots className="text-purple-500 text-lg" />, title: "Community Support", description: "Peer Q&A and mentorship", link: "/community" },
  ];

  const productItems = [
    { icon: <FaCube className="text-purple-400 text-lg" />, title: "Resume Builder", description: "Craft a professional resume in minutes", link: "/resume-builder" },
    { icon: <FaDraftingCompass className="text-purple-500 text-lg" />, title: "Placement Gateway", description: "Access curated job opportunities", link: "/placement-gateway" },
    { icon: <FaTasks className="text-purple-600 text-lg" />, title: "Skill AI Lab", description: "Hands-on projects and tutorials", link: "/skill-ai-lab" },
    { icon: <FaFileAlt className="text-purple-500 text-lg" />, title: "Resume Analyzer", description: "ATS-optimized resume feedback", link: "/resume-analyzer" },
    { icon: <FaBriefcase className="text-purple-600 text-lg" />, title: "Internship Matcher", description: "AI-matched internships for you", link: "/internship-matcher" },
    { icon: <FaChartLine className="text-purple-400 text-lg" />, title: "Career Dashboard", description: "Track learning and placement goals", link: "/career-dashboard" },
  ];

  const authItems = [
    { icon: <FaSignInAlt className="text-purple-400 text-lg" />, title: "Login", description: "Access your account", link: "/login" },
    { icon: <FaUserPlus className="text-purple-500 text-lg" />, title: "Create Account", description: "Start your journey with us", link: "/register" },
  ];

  const userMenuItems = [
    { title: "Dashboard", link: "/dashboard" },
    { title: "Profile", link: "/profile" },
    { title: "Logout", action: () => setIsLoggedIn(false) },
  ];

  const mobileMenuVariants: Variants = {
    closed: { y: "-100vh", transition: { duration: 0.4 } },
    open: { y: "0", transition: { duration: 0.4 } },
  };

  const dropdownVariants: Variants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  const handleHover = (menu: string) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setHoveredMenu(menu);
  };

  const handleLeave = () => {
    hoverTimeout.current = setTimeout(() => setHoveredMenu(null), 150);
  };

  const renderDropdown = (items: any[], menuType: string) => (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={dropdownVariants}
      className="absolute top-full mt-2 rounded-md border border-gray-200 dark:border-zinc-700 shadow-lg bg-white dark:bg-zinc-800 z-[999] w-80 max-h-[70vh] overflow-y-auto"
      onMouseEnter={() => handleHover(menuType)}
      onMouseLeave={handleLeave}
    >
      {items.map((item, idx) => (
        <Link
          key={idx}
          to={item.link}
          className="flex items-start gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors"
          onClick={() => setHoveredMenu(null)}
        >
          <div>{item.icon}</div>
          <div>
            <div className="font-medium text-sm text-black dark:text-white">{item.title}</div>
            <p className="text-xs text-gray-800 dark:text-gray-200">{item.description}</p>
          </div>
        </Link>
      ))}
    </motion.div>
  );

  const renderUserMenu = (items: any[]) => (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={dropdownVariants}
      className="absolute top-full right-0 mt-2 w-44 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 shadow-lg rounded-md py-2 z-[999]"
      onMouseEnter={() => handleHover("user")}
      onMouseLeave={handleLeave}
    >
      {items.map((item, idx) =>
        item.link ? (
          <Link
            key={idx}
            to={item.link}
            className="block px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-700"
            onClick={() => setHoveredMenu(null)}
          >
            {item.title}
          </Link>
        ) : (
          <button
            key={idx}
            className="w-full text-left px-4 py-2 text-sm text-black dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-700"
            onClick={() => {
              item.action?.();
              setHoveredMenu(null);
            }}
          >
            {item.title}
          </button>
        )
      )}
    </motion.div>
  );

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 overflow-visible
        ${theme === "dark"
          ? "bg-black/70 border-zinc-800 text-white"
          : "bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6] text-white border-transparent"
        }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center h-[60px] overflow-visible relative">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="FresherBot Logo" className="h-8" />
        </Link>

        {isMobile ? (
          <>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X /> : <Menu />}
              </Button>
            </div>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial="closed"
                  animate="open"
                  exit="closed"
                  variants={mobileMenuVariants}
                  className="fixed inset-0 bg-white dark:bg-zinc-900 z-[999] p-6 pt-20 overflow-y-auto"
                >
                  {/* Add mobile menu content here if needed */}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <div className="flex items-center space-x-6 text-sm font-medium text-white relative z-[999]">
            <div onMouseEnter={() => handleHover("why")} onMouseLeave={handleLeave} className="relative">
              <span className="cursor-pointer flex items-center gap-1 hover:text-yellow-300">
                Why FresherBot <ChevronDown className="w-4 h-4" />
              </span>
              <AnimatePresence>
                {hoveredMenu === "why" && renderDropdown(whyFresherbotItems, "why")}
              </AnimatePresence>
            </div>

            <div onMouseEnter={() => handleHover("product")} onMouseLeave={handleLeave} className="relative">
              <span className="cursor-pointer flex items-center gap-1 hover:text-yellow-300">
                Product <ChevronDown className="w-4 h-4" />
              </span>
              <AnimatePresence>
                {hoveredMenu === "product" && renderDropdown(productItems, "product")}
              </AnimatePresence>
            </div>

            <Link to="/blog" className="hover:text-yellow-300">Blog</Link>

            <div className="flex items-center space-x-4 ml-4">
              <ThemeToggle />
              {isLoggedIn ? (
                <div onMouseEnter={() => handleHover("user")} onMouseLeave={handleLeave} className="relative">
                  <button className="flex items-center gap-2 hover:text-yellow-300">
                    <FaUserCircle className="w-6 h-6" />
                    <span>{userName}</span>
                  </button>
                  <AnimatePresence>
                    {hoveredMenu === "user" && renderUserMenu(userMenuItems)}
                  </AnimatePresence>
                </div>
              ) : (
                <div onMouseEnter={() => handleHover("auth")} onMouseLeave={handleLeave} className="relative">
                  <button className="flex items-center gap-2 hover:text-yellow-300">
                    <FaUserCircle className="w-6 h-6" />
                    <span>Hello, Sign In</span>
                  </button>
                  <AnimatePresence>
                    {hoveredMenu === "auth" && renderDropdown(authItems, "auth")}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
