import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Candidate from "./pages/Candidate";
import Employer from "./pages/Employer";
import College from "./pages/College";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Candidate Pages
import CandidatePrograms from "./pages/candidate/Programs";
import CandidateInternships from "./pages/candidate/Internships";
import CandidateBlog from "./pages/candidate/Blog";

// Employer Pages
import EmployerHiringAssessments from "./pages/employer/HiringAssessments";
import EmployerHackathon from "./pages/employer/Hackathon";
import EmployerCampusHiring from "./pages/employer/CampusHiring";

// College Pages
import CollegeLMS from "./pages/college/LMS";
import CollegeCRT from "./pages/college/CRT";
import CollegeHRCC from "./pages/college/HRCC";

const queryClient = new QueryClient();

const App = () => {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const storedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    return storedTheme || "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="bg-white text-black dark:bg-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Navbar theme={theme} setTheme={setTheme} />
            <Routes>
              <Route path="/" element={<Index theme={theme} setTheme={setTheme} />} />
              <Route path="/why-fresherbot" element={<Index theme={theme} setTheme={setTheme} />} />

              <Route path="/candidate" element={<Candidate theme={theme} setTheme={setTheme} />} />
              <Route path="/candidate/blog" element={<CandidateBlog theme={theme} setTheme={setTheme} />} />
              <Route path="/candidate/programs" element={<CandidatePrograms theme={theme} setTheme={setTheme} />} />
              <Route path="/candidate/internships" element={<CandidateInternships theme={theme} setTheme={setTheme} />} />

              <Route path="/employer" element={<Employer theme={theme} setTheme={setTheme} />} />
              <Route path="/employer/hiring-assessments" element={<EmployerHiringAssessments theme={theme} setTheme={setTheme} />} />
              <Route path="/employer/hackathon" element={<EmployerHackathon theme={theme} setTheme={setTheme} />} />
              <Route path="/employer/campus-hiring" element={<EmployerCampusHiring theme={theme} setTheme={setTheme} />} />

              <Route path="/college" element={<College theme={theme} setTheme={setTheme} />} />
              <Route path="/college/lms" element={<CollegeLMS theme={theme} setTheme={setTheme} />} />
              <Route path="/college/crt" element={<CollegeCRT theme={theme} setTheme={setTheme} />} />
              <Route path="/college/hrcc" element={<CollegeHRCC theme={theme} setTheme={setTheme} />} />

              <Route path="/login" element={<Login theme={theme} setTheme={setTheme} />} />
              <Route path="/register" element={<Register theme={theme} setTheme={setTheme} />} />

              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </div>
  );
};

export default App;
