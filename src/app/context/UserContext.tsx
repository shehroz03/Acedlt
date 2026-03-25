import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  avatar: string;
  role: 'buyer' | 'seller';
  membershipTier: 'VIP' | 'Pro' | 'Standard';
  isFirstTimeSeller?: boolean;
}

interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  switchToSelling: () => void;
  switchToBuying: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    // Mock login - in real app, this would be an API call
    const mockUser: User = {
      name: 'Shehroz Shafiq',
      email: email,
      avatar: 'SS',
      role: 'buyer',
      membershipTier: 'VIP',
      isFirstTimeSeller: false // Changed to false so it goes directly to dashboard
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const switchToSelling = () => {
    if (user) {
      setUser({ ...user, role: 'seller' });
    }
  };

  const switchToBuying = () => {
    if (user) {
      setUser({ ...user, role: 'buyer' });
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        switchToSelling,
        switchToBuying
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}