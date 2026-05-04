import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useHubAuth } from '@/contexts/HubAuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LogOut, User, Home, Users, MessageSquare, CreditCard, Film } from 'lucide-react';

const tierName = (tier) => {
  switch (tier) {
    case 'tier1': return 'Founder';
    case 'tier2': return 'Preferred';
    case 'tier3': return 'Base';
    default: return 'Free';
  }
};

const dashboardLinkFor = (user) => {
  if (!user) return '/hub';
  if (user.subscription_tier === 'tier1') return '/hub/dashboard-tier1';
  if (user.subscription_tier === 'tier2') return '/hub/dashboard-tier2';
  if (user.subscription_tier === 'tier3') return '/hub/dashboard-tier3';
  return '/hub/subscription-plans';
};

const Header = () => {
  const { currentUser, isAuthenticated, logout } = useHubAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/hub');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/hub" className="flex items-center space-x-2">
            <img
              src="https://i.imgur.com/1ZULMWm.png"
              alt="XGEN HUB Logo"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <nav className="flex items-center space-x-6">
            <Link to="/hub" className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>

            <Link to="/hub/media" className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors">
              <Film className="w-4 h-4" />
              <span className="hidden sm:inline">Media</span>
            </Link>

            <Link to="/hub/subscription-plans" className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors">
              <CreditCard className="w-4 h-4" />
              <span className="hidden sm:inline">Pricing</span>
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to={dashboardLinkFor(currentUser)}
                  className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <Users className="w-4 h-4" />
                  <span className="hidden sm:inline">Candidates</span>
                </Link>

                {(currentUser.subscription_tier === 'tier1' || currentUser.subscription_tier === 'tier2') && (
                  <Link
                    to="/hub/chat"
                    className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="hidden sm:inline">Chat</span>
                  </Link>
                )}

                <Link
                  to="/hub/account"
                  className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Account</span>
                </Link>

                <div className="hidden md:flex items-center space-x-2 border-l pl-4 ml-2">
                  <span className="text-sm font-medium text-gray-900">{currentUser.name || currentUser.username}</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {tierName(currentUser.subscription_tier)}
                  </Badge>
                </div>

                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  size="sm"
                  className="flex items-center space-x-1 text-gray-600 hover:text-red-600"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/hub/login">
                  <Button variant="ghost" size="sm">Login</Button>
                </Link>
                <Link to="/hub/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
