import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchUserAttributes, getCurrentUser, signOut } from 'aws-amplify/auth';
import { isAmplifyConfigured } from '@/lib/amplify';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    checkUserAuth();
  }, []);

  const checkUserAuth = async () => {
    try {
      setIsLoadingAuth(true);
      if (!isAmplifyConfigured) {
        setUser(null);
        setIsAuthenticated(false);
        setAuthChecked(true);
        setIsLoadingAuth(false);
        return;
      }
      const currentUser = await getCurrentUser();
      const attributes = await fetchUserAttributes();
      setUser({ id: currentUser.userId, username: currentUser.username, ...attributes });
      setIsAuthenticated(true);
      setIsLoadingAuth(false);
      setAuthChecked(true);
      const returnTo = sessionStorage.getItem('auth_return_to');
      if (returnTo) {
        sessionStorage.removeItem('auth_return_to');
        window.location.replace(returnTo);
      }
    } catch (error) {
      setIsLoadingAuth(false);
      setIsAuthenticated(false);
      setAuthChecked(true);
    }
  };

  const logout = async (shouldRedirect = true) => {
    setUser(null);
    setIsAuthenticated(false);
    
    if (isAmplifyConfigured) await signOut();
    if (shouldRedirect) window.location.assign('/');
  };

  const navigateToLogin = () => {
    window.location.assign('/login?returnTo=' + encodeURIComponent(window.location.pathname + window.location.search));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoadingAuth,
      authChecked,
      logout,
      navigateToLogin,
      checkUserAuth
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
