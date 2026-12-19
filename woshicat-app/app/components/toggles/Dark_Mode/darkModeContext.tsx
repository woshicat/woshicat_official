'use client';
import { col } from 'framer-motion/client';
import React, { createContext, useContext, useState, useEffect } from 'react';

interface DarkModeType {
  darkMode: boolean,
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>
};

const DarkModeContext = createContext<DarkModeType | undefined>(undefined);

export const DarkModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const userColorPref = () => {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
      setDarkMode(event.matches ? true : false);
    });
  };

  useEffect(() => {
    userColorPref();
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) setDarkMode(true);
    return () => {
      window.matchMedia('(prefers-color-scheme: dark)').removeEventListener('change', event => {
      setDarkMode(event.matches ? true : false);
      // use newColorScheme
    });
    };
  }, []);

  return (
    <DarkModeContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}

export const DarkMode = () => {
  const context = useContext(DarkModeContext);
  if (!context) {
    throw new Error('DarkMode must be used within a DarkModeProvider');
  }
  return context;
};