'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ENDPOINTS } from './endpoints';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  updateProfile: (userData: Partial<User>) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is logged in on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (token) {
          // In a real app, you'd verify the token with your backend
          const userData = localStorage.getItem('userData');
          if (userData) {
            setUser(JSON.parse(userData));
          }
        } else if (process.env.NODE_ENV === 'development') {
          // Auto-login for development
          const devUser: User = {
            id: 'dev-user-1',
            email: 'developer@resumecoach.com',
            name: 'Developer User',
            avatar: undefined,
          };
          setUser(devUser);
          localStorage.setItem('authToken', 'dev-token');
          localStorage.setItem('userData', JSON.stringify(devUser));
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Development bypass - accept any email/password for now
      if (process.env.NODE_ENV === 'development') {
        const userData: User = {
          id: 'dev-user-1',
          email: email,
          name: email.split('@')[0] || 'Developer User',
          avatar: undefined,
        };
        
        setUser(userData);
        localStorage.setItem('authToken', 'dev-token');
        localStorage.setItem('userData', JSON.stringify(userData));
        return true;
      }
      
      // Simulate API call - replace with actual API call
      const response = await fetch(ENDPOINTS.API.AUTH.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        const userData: User = {
          id: data.user.id,
          email: data.user.email,
          name: data.user.name,
          avatar: data.user.avatar,
        };
        
        setUser(userData);
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userData', JSON.stringify(userData));
        return true;
      } else {
        throw new Error('Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // Simulate API call - replace with actual API call
      await fetch(ENDPOINTS.API.AUTH.LOGOUT, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
        },
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
    }
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Development bypass - accept any registration for now
      if (process.env.NODE_ENV === 'development') {
        const userData: User = {
          id: 'dev-user-1',
          email: email,
          name: name,
          avatar: undefined,
        };
        
        setUser(userData);
        localStorage.setItem('authToken', 'dev-token');
        localStorage.setItem('userData', JSON.stringify(userData));
        return true;
      }
      
      // Simulate API call - replace with actual API call
      const response = await fetch(ENDPOINTS.API.AUTH.REGISTER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
      });

      if (response.ok) {
        const data = await response.json();
        const userData: User = {
          id: data.user.id,
          email: data.user.email,
          name: data.user.name,
          avatar: data.user.avatar,
        };
        
        setUser(userData);
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userData', JSON.stringify(userData));
        return true;
      } else {
        throw new Error('Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (userData: Partial<User>): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Simulate API call - replace with actual API call
      const response = await fetch(ENDPOINTS.API.USER.UPDATE, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        const updatedUser: User = { 
          id: user?.id || '',
          email: user?.email || '',
          name: user?.name || '',
          avatar: user?.avatar,
          ...userData 
        };
        setUser(updatedUser);
        localStorage.setItem('userData', JSON.stringify(updatedUser));
        return true;
      } else {
        throw new Error('Profile update failed');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    register,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 