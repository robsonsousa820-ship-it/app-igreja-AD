import React, { createContext, useState, ReactNode, useContext } from 'react';
import { useAuth } from './AuthContext';

interface AdminContextType {
  isAdminMode: boolean;
  toggleAdminMode: () => void;
}

export const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (context === undefined) {
        throw new Error('useAdmin must be used within an AdminProvider');
    }
    return context;
};

interface AdminProviderProps {
  children: ReactNode;
}

export const AdminProvider: React.FC<AdminProviderProps> = ({ children }) => {
  const { isAdmin } = useAuth();
  const [isAdminMode, setIsAdminMode] = useState(false);

  const toggleAdminMode = () => {
    if (isAdmin) {
        setIsAdminMode(prev => !prev);
    } else {
        setIsAdminMode(false);
    }
  };

  const value = {
      isAdminMode: isAdmin && isAdminMode, // Only true if user is admin AND toggle is on
      toggleAdminMode
  }

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};
