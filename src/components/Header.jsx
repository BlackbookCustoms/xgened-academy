import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import AnimatedRotatingText from './AnimatedRotatingText';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isHomePage = location.pathname === '/';

  const navLinks = [
    { name: 'Platform', to: 'platform', type: 'scroll' },
    { name: 'News', to: '/news', type: 'route' },
    { name: 'Contact', to: 'contact', type: 'scroll' },
    { name: 'Application', to: '/apply', type: 'route' },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 md:h-28">
          <div className="flex items-center pr-6 h-full py-2">
            <RouterLink 
              to="/" 
              className="flex items-center h-full transition-transform hover:scale-[1.02] active:scale-95"
            >
              <AnimatedRotatingText variant="header" />
            </RouterLink>
          </div>

          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => {
              if (link.type === 'route') {
                return (
                  <RouterLink
                    key={link.to}
                    to={link.to}
                    className={`text-gray-900 hover:text-blue-600 font-semibold text-base transition-colors relative group py-2 ${location.pathname.startsWith(link.to) && link.to !== '/' ? 'text-blue-600' : ''}`}
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
                  </RouterLink>
                );
              }
              
              if (!isHomePage) {
                return (
                  <RouterLink
                    key={link.to}
                    to={`/#${link.to}`}
                    className="text-gray-900 hover:text-blue-600 font-semibold text-base transition-colors relative group py-2"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
                  </RouterLink>
                );
              }

              return (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  offset={-112}
                  className="text-gray-900 hover:text-blue-600 font-semibold text-base cursor-pointer transition-colors relative group py-2"
                  activeClass="text-blue-600"
                  spy={true}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
                </ScrollLink>
              );
            })}

            {user ? (
              <div className="flex items-center gap-4">
                <RouterLink to="/admin-dashboard" className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                  Dashboard
                </RouterLink>
                <Button 
                  onClick={handleLogout} 
                  variant="outline" 
                  size="sm"
                  className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                >
                  <LogOut size={16} /> Logout
                </Button>
              </div>
            ) : (
              <RouterLink to="/login">
                <Button variant="ghost" size="sm" className="gap-2 text-gray-600">
                  <LogIn size={16} /> Login
                </Button>
              </RouterLink>
            )}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-3 text-gray-900 hover:text-blue-600 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <nav className="flex flex-col py-6 px-6 space-y-4">
              {navLinks.map((link) => {
                if (link.type === 'route') {
                  return (
                    <RouterLink
                      key={link.to}
                      to={link.to}
                      className={`font-bold text-xl py-4 px-4 rounded-xl transition-colors ${location.pathname.startsWith(link.to) && link.to !== '/' ? 'text-blue-600 bg-blue-50' : 'text-gray-900 hover:text-blue-600 hover:bg-blue-50'}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </RouterLink>
                  );
                }

                if (!isHomePage) {
                  return (
                    <RouterLink
                      key={link.to}
                      to={`/#${link.to}`}
                      className="text-gray-900 hover:text-blue-600 font-bold text-xl py-4 px-4 rounded-xl hover:bg-blue-50 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </RouterLink>
                  );
                }

                return (
                  <ScrollLink
                    key={link.to}
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-112}
                    className="text-gray-900 hover:text-blue-600 font-bold text-xl py-4 px-4 rounded-xl hover:bg-blue-50 cursor-pointer transition-colors"
                    activeClass="text-blue-600 bg-blue-50"
                    spy={true}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </ScrollLink>
                );
              })}
              
              <div className="border-t border-gray-100 pt-4 mt-2">
                {user ? (
                  <div className="flex flex-col gap-2">
                    <RouterLink
                      to="/admin-dashboard"
                      className="text-center font-bold text-lg py-3 px-4 rounded-xl bg-blue-50 text-blue-600 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Admin Dashboard
                    </RouterLink>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center justify-center gap-2 font-bold text-lg py-3 px-4 rounded-xl text-red-600 hover:bg-red-50 transition-colors w-full"
                    >
                      <LogOut size={20} /> Logout
                    </button>
                  </div>
                ) : (
                  <RouterLink
                    to="/login"
                    className="flex items-center justify-center gap-2 font-bold text-lg py-3 px-4 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LogIn size={20} /> Admin Login
                  </RouterLink>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;