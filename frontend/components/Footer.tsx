import Link from 'next/link';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="py-6 mt-auto" style={{ backgroundColor: '#fff3e0' }}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6 text-gray-700">
            <Link href="/" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="/about" className="hover:text-gray-900 transition-colors">
              About Us
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="/contact" className="hover:text-gray-900 transition-colors">
              Contact Us
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors"
              aria-label="Facebook"
            >
              <FiFacebook className="text-xl" />
            </a>
            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors"
              aria-label="Twitter"
            >
              <FiTwitter className="text-xl" />
            </a>
            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors"
              aria-label="Instagram"
            >
              <FiInstagram className="text-xl" />
            </a>
          </div>
          <div className="text-gray-700 text-sm">
            <p>&copy; 2024 Astro Dashboard. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

