"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { verifyPassword } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

const AUTH_KEY = 'easy-beef-auth';

interface AuthContextType {
  isAuthenticated: boolean;
  checkAuth: () => void;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const checkAuth = useCallback(() => {
    setIsLoading(true);
    try {
      const authStatus = sessionStorage.getItem(AUTH_KEY);
      const isAuthed = authStatus === 'true';
      setIsAuthenticated(isAuthed);
    } catch (error) {
        // sessionStorage is not available on the server
        setIsAuthenticated(false);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (password: string) => {
    const result = await verifyPassword(password);
    if (result.success) {
      try {
        sessionStorage.setItem(AUTH_KEY, 'true');
      } catch (error) {
        // sessionStorage is not available
      }
      setIsAuthenticated(true);
      toast({ title: "Success", description: "Access granted." });
      return true;
    } else {
      toast({ variant: "destructive", title: "Error", description: result.message });
      return false;
    }
  };

  const logout = () => {
    try {
      sessionStorage.removeItem(AUTH_KEY);
    } catch (error) {
       // sessionStorage is not available
    }
    setIsAuthenticated(false);
  };
  
  const value = { isAuthenticated, checkAuth, login, logout };

  if (isLoading) {
      return (
        <div className="flex h-screen w-screen items-center justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
