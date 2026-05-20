import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthChange, getCurrentUser } from '../firebase/authService';
import { getUserProfile, createUserProfile } from '../firebase/firestoreService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthChange(async (authUser) => {
      try {
        if (authUser) {
          setUser(authUser);
          
          // Fetch user profile from Firestore
          const profileResult = await getUserProfile(authUser.uid);
          
          if (profileResult.success && profileResult.data) {
            setUserProfile(profileResult.data);
          } else {
            // Create default profile if doesn't exist
            const newProfile = {
              email: authUser.email,
              displayName: authUser.displayName || 'User',
              photoURL: authUser.photoURL || null,
              uid: authUser.uid,
              theme: 'light',
              notifications: true
            };
            
            await createUserProfile(authUser.uid, newProfile);
            setUserProfile(newProfile);
          }
        } else {
          setUser(null);
          setUserProfile(null);
        }
      } catch (err) {
        setError(err.message);
        console.error('Auth state error:', err);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    user,
    userProfile,
    loading,
    error,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  
  return context;
};
