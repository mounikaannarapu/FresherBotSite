import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeContext";  // use the hook, not direct context import

const NotFound = () => {
  const location = useLocation();

  // Use the custom hook to get theme and toggleTheme
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 text-gray-900 dark:text-white">404</h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
          Oops! Page not found
        </p>
        <Button
          className="bg-purple-600 hover:bg-purple-500 text-white"
          asChild
          // Optional: You can add onClick to toggle the theme if you want
          // onClick={toggleTheme}
        >
          <Link to="/">Return to Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
