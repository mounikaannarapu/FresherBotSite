import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear: number = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#ede9fe] via-[#f3e8ff] to-white text-purple-800 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 dark:text-gray-300 border-t border-purple-200 dark:border-gray-700 transition-colors duration-300">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-extrabold mb-4 text-purple-900 dark:text-white">FresherBot</h3>
            <p className="mb-4 text-purple-700 dark:text-gray-400">
              Connecting talented freshers with the right opportunities.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-purple-400 hover:text-purple-700 dark:text-gray-400 dark:hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="text-purple-400 hover:text-purple-700 dark:text-gray-400 dark:hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-purple-400 hover:text-purple-700 dark:text-gray-400 dark:hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="text-purple-400 hover:text-purple-700 dark:text-gray-400 dark:hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-purple-900 dark:text-white">Products</h4>
            <ul className="space-y-2 text-purple-700 dark:text-gray-400">
              <li><Link to="/assessments" className="hover:text-purple-900 dark:hover:text-white transition-colors">Assessments</Link></li>
              <li><Link to="/proctoring" className="hover:text-purple-900 dark:hover:text-white transition-colors">Proctoring</Link></li>
              <li><Link to="/analytics" className="hover:text-purple-900 dark:hover:text-white transition-colors">Analytics</Link></li>
              <li><Link to="/integrations" className="hover:text-purple-900 dark:hover:text-white transition-colors">Integrations</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-purple-900 dark:text-white">Resources</h4>
            <ul className="space-y-2 text-purple-700 dark:text-gray-400">
              <li><Link to="/blog" className="hover:text-purple-900 dark:hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/guides" className="hover:text-purple-900 dark:hover:text-white transition-colors">Guides</Link></li>
              <li><Link to="/case-studies" className="hover:text-purple-900 dark:hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link to="/help-center" className="hover:text-purple-900 dark:hover:text-white transition-colors">Help Center</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-purple-900 dark:text-white">Company</h4>
            <ul className="space-y-2 text-purple-700 dark:text-gray-400">
              <li><Link to="/about" className="hover:text-purple-900 dark:hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-purple-900 dark:hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/careers" className="hover:text-purple-900 dark:hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/privacy" className="hover:text-purple-900 dark:hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-purple-900 dark:hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-purple-200 dark:border-gray-700 mt-12 pt-8 text-center text-sm text-purple-500 dark:text-gray-500">
          <p>&copy; {currentYear} FresherBot. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
