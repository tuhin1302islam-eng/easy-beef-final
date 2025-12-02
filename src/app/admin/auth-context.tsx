"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { verifyPassword } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  isAuthenticated: boolean;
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

  useEffect(() => {
    // We start with not authenticated and loading false.
    setIsAuthenticated(false);
    setIsLoading(false);
  }, []);

  const login = async (password: string) => {
    const result = await verifyPassword(password);
    if (result.success) {
      setIsAuthenticated(true);
      toast({ title: "Success", description: "Access granted." });
      return true;
    } else {
      toast({ variant: "destructive", title: "Error", description: result.message });
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
  };
  
  const value = { isAuthenticated, login, logout };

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
