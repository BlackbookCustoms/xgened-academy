import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active sessions and sets the user
    const getSession = async () => {
      try {
        console.log('AuthContext: Fetching initial session...');
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) {
          console.error('AuthContext: Error fetching session:', error.message);
        } else {
          console.log('AuthContext: Initial session retrieved.', session ? 'User is logged in.' : 'No active session.');
        }
        setUser(session?.user ?? null);
      } catch (err) {
        console.error('AuthContext: Unexpected error fetching session:', err);
      } finally {
        setLoading(false);
      }
    };

    getSession();

    // Listen for changes on auth state (logged in, signed out, etc.)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log(`AuthContext: Auth state changed. Event: ${event}`);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email, password) => {
    console.log(`AuthContext: Attempting signInWithPassword for email: ${email}`);
    const response = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (response.error) {
      console.error('AuthContext: Login failed:', response.error.message);
    } else {
      console.log('AuthContext: Login successful for user:', response.data.user?.id);
    }
    
    return response;
  };

  const logout = async () => {
    console.log('AuthContext: Attempting to sign out...');
    const response = await supabase.auth.signOut();
    if (response.error) {
      console.error('AuthContext: Logout failed:', response.error.message);
    } else {
      console.log('AuthContext: Logout successful.');
    }
    return response;
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};