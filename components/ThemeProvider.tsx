
import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useApp();
  
  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', state.settings.primaryColor);
    document.body.style.fontFamily = state.settings.fontFamily + ', sans-serif';
  }, [state.settings.primaryColor, state.settings.fontFamily]);

  return <>{children}</>;
};
