import React, { createContext, useContext, useState, useEffect } from 'react';
import bcrypt from 'bcryptjs';

const AdminAuthContext = createContext({});

// Hardcoded admin credentials for demonstration purposes
// Email: 1@xgened.email
// Password: XgenedX
const ADMIN_EMAIL = '1@xgened.email';
const ADMIN_PASSWORD_HASH = bcrypt.hashSync('XgenedX', 10); 

export const AdminAuthProvider = ({ children }) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing session
    const token = localStorage.getItem('admin_session_token');
    if (token === 'valid_admin_session_placeholder') {
      setIsAdminAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Updated logic to validate email instead of username
        if (email === ADMIN_EMAIL && bcrypt.compareSync(password, ADMIN_PASSWORD_HASH)) {
          // Store a mock token in local storage
          localStorage.setItem('admin_session_token', 'valid_admin_session_placeholder');
          setIsAdminAuthenticated(true);
          resolve({ success: true });
        } else {
          resolve({ success: false, error: 'Invalid email or password' });
        }
      }, 500); // Simulate network delay
    });
  };

  const logout = () => {
    localStorage.removeItem('admin_session_token');
    setIsAdminAuthenticated(false);
  };

  return (
    <AdminAuthContext.Provider value={{ isAdminAuthenticated, login, logout, loading }}>
      {!loading && children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);