import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const BottomNav = () => {
  return (
    <motion.div 
      className="fixed bottom-0 left-0 right-0 bg-[#6C3FC9] shadow-lg z-50 py-3 px-4 border-t border-[#5A30A3]"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          
          {/* WhatsApp */}
          <a 
            href="https://wa.me/919876543210" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center"
          >
            <div className="bg-[#22c55e] rounded-full p-2 mb-1 shadow-md">
              <MessageCircle className="h-5 w-5 text-white" />
            </div>
            <span className="text-xs font-medium text-white/90">WhatsApp</span>
          </a>

          {/* Register Button */}
          <Button 
            className="bg-[#8B5CF6] hover:bg-[#7B65E8] text-white font-medium rounded-full px-6 py-2 transition-all duration-300 shadow-md"
            asChild
          >
            <Link to="/register">
              Register Now
            </Link>
          </Button>

          {/* Call Us */}
          <a 
            href="tel:+919876543210" 
            className="flex flex-col items-center"
          >
            <div className="bg-[#8F76FF] rounded-full p-2 mb-1 shadow-md">
              <Phone className="h-5 w-5 text-white" />
            </div>
            <span className="text-xs font-medium text-white/90">Call Us</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default BottomNav;
