import React, { createContext, useState, useEffect } from 'react';
import { Appearance } from 'react-native';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = Appearance.getColorScheme(); // ✅ renamed to avoid shadowing
  const [darkMode, setDarkMode] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setDarkMode(colorScheme === 'dark');
    });

    return () => subscription.remove();
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const theme = {
    darkMode,
    toggleDarkMode,
    colors: {
      background: darkMode ? '#121212' : '#ffffff',
      text: darkMode ? '#ffffff' : '#000000',
      card: darkMode ? '#1e1e1e' : '#f2f2f2',
      border: darkMode ? '#333' : '#ccc',
      icon: darkMode ? '#fff' : '#333',
      iconMuted: darkMode ? '#aaa' : '#888',
    },
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};
