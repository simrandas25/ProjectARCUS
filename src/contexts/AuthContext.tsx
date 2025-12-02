import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  department: string;
  role: 'faculty' | 'admin' | 'dean';
  initials: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, department: string, role: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('arcus_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    const users = JSON.parse(localStorage.getItem('arcus_users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('arcus_user', JSON.stringify(userWithoutPassword));
      return true;
    }
    
    // Default demo user if no users exist
    if (users.length === 0 && email === 'demo@arcus.edu' && password === 'demo') {
      const demoUser = {
        id: '1',
        name: 'Dr. Evelyn Reed',
        email: 'demo@arcus.edu',
        department: 'Academic Affairs',
        role: 'dean' as const,
        initials: 'ER'
      };
      setUser(demoUser);
      localStorage.setItem('arcus_user', JSON.stringify(demoUser));
      return true;
    }
    
    return false;
  };

  const signup = async (name: string, email: string, password: string, department: string, role: string): Promise<boolean> => {
    // Simulate API call
    const users = JSON.parse(localStorage.getItem('arcus_users') || '[]');
    
    // Check if user already exists
    if (users.find((u: any) => u.email === email)) {
      return false;
    }
    
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In production, this would be hashed
      department,
      role: role as 'faculty' | 'admin' | 'dean',
      initials
    };
    
    users.push(newUser);
    localStorage.setItem('arcus_users', JSON.stringify(users));
    
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('arcus_user', JSON.stringify(userWithoutPassword));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('arcus_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
