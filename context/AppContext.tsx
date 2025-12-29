
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState } from '../types';
import { INITIAL_STATE } from '../constants';

interface AppContextType {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('doctor_house_state');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    localStorage.setItem('doctor_house_state', JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, setState, isAdmin, setIsAdmin }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
