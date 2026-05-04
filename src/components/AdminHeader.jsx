import React from 'react';
import { LogOut, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { Button } from '@/components/ui/button';

const AdminHeader = () => {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin-login');
  };

  return (
    <header className="bg-admin-surface border-b border-admin-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="bg-admin-accent/10 p-2 rounded-lg">
              <ShieldAlert className="w-6 h-6 text-admin-accent" />
            </div>
            <h1 className="text-xl font-bold text-admin-text-primary tracking-tight">
              XGEN <span className="text-admin-text-secondary font-medium">Admin Portal</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 mr-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm text-admin-text-secondary font-medium">System Online</span>
            </div>
            <Button 
              onClick={handleLogout} 
              variant="outline" 
              className="gap-2 border-admin-border text-admin-text-primary hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;