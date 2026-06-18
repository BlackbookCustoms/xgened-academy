import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">XGEN HUB</h3>
            <p className="text-sm">
              Connecting talented students with opportunities through comprehensive performance tracking and career development insights.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/hub" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/hub/subscription-plans" className="hover:text-white transition-colors">Subscription Plans</Link>
              </li>
              <li>
                <Link to="/hub/login" className="hover:text-white transition-colors">Login</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <p className="text-sm">
              Email: info@xgen.academy<br />
              Phone: 661-588-3841
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} XGEN HUB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;