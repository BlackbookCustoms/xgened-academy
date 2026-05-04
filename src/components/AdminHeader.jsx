import React from 'react';
import { LogOut, ShieldAlert, ExternalLink } from 'lucide-react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

const AdminHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin-login');
  };

  return (
    <header className="bg-admin-surface border-b border-admin-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <RouterLink to="/admin-dashboard" className="flex items-center gap-3">
            <div className="bg-admin-accent/10 p-2 rounded-lg">
              <ShieldAlert className="w-6 h-6 text-admin-accent" />
            </div>
            <h1 className="text-xl font-bold text-admin-text-primary tracking-tight">
              XGEN <span className="text-admin-text-secondary font-medium">Admin Portal</span>
            </h1>
          </RouterLink>

          <div className="flex items-center gap-3">
            <RouterLink
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-admin-text-secondary hover:text-admin-accent transition-colors"
              title="Open public site in a new tab"
            >
              <ExternalLink size={14} /> View site
            </RouterLink>

            {user?.email && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs font-semibold text-blue-900">{user.email}</span>
              </div>
            )}

            <Button
              onClick={handleLogout}
              variant="outline"
              className="gap-2 border-admin-border text-admin-text-primary hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;