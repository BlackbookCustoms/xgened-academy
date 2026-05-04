import React, { createContext, useContext, useState, useEffect } from 'react';
import { pb } from '@/lib/customSupabaseClient';

const HubAuthContext = createContext();

export const useHubAuth = () => useContext(HubAuthContext);

export const HubAuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(pb.authStore.record);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (pb.authStore.isValid) {
        try {
          await pb.collection('users').authRefresh({ $autoCancel: false });
          setCurrentUser(pb.authStore.record);
        } catch (error) {
          // users collection may not exist yet during early dev; fail soft
          pb.authStore.clear();
          setCurrentUser(null);
        }
      }
      setLoading(false);
    };

    checkAuth();

    const unsubscribe = pb.authStore.onChange(() => {
      setCurrentUser(pb.authStore.record);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    const authData = await pb.collection('users').authWithPassword(email, password, { $autoCancel: false });
    setCurrentUser(authData.record);
    return authData;
  };

  const signup = async (data) => {
    const record = await pb.collection('users').create({
      ...data,
      subscription_tier: 'none',
      subscription_status: 'inactive',
    }, { $autoCancel: false });
    await login(data.email, data.password);
    return record;
  };

  const logout = () => {
    pb.authStore.clear();
    setCurrentUser(null);
  };

  const isAdmin = currentUser?.username === 'admin';

  return (
    <HubAuthContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      isAdmin,
      login,
      signup,
      logout,
      loading,
    }}>
      {!loading && children}
    </HubAuthContext.Provider>
  );
};
