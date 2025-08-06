"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User } from '@/types';
import { getUsers, addUser, type NewUser, type StoredUser } from '@/lib/auth';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => { success: boolean, message?: string };
  logout: () => void;
  register: (newUser: NewUser) => { success: boolean, message?: string };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<StoredUser[]>([]);

  useEffect(() => {
    // Load users from our mock database (localStorage)
    setUsers(getUsers());
    
    // Check if a user is "logged in" from a previous session
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (loggedInUser) {
        setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const login = (email: string, password: string): { success: boolean, message?: string } => {
    const storedUsers = getUsers();
    const userToLogin = storedUsers.find(u => u.email === email);

    if (!userToLogin) {
      return { success: false, message: "User not found." };
    }
    // In a real app, you'd check a hashed password. Here, we'll just check the plain text one.
    if (userToLogin.password !== password) {
        return { success: false, message: "Incorrect password." };
    }

    const currentUser: User = { id: userToLogin.id, name: userToLogin.name, email: userToLogin.email };
    setUser(currentUser);
    sessionStorage.setItem('loggedInUser', JSON.stringify(currentUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('loggedInUser');
  };

  const register = (newUser: NewUser): { success: boolean, message?: string } => {
    const result = addUser(newUser);
    if(result.success && result.user) {
        const currentUser: User = { id: result.user.id, name: result.user.name, email: result.user.email };
        setUser(currentUser);
        sessionStorage.setItem('loggedInUser', JSON.stringify(currentUser));
        setUsers(getUsers()); // refresh user list
    }
    return result;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
