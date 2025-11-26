import React, { createContext, useState } from 'react';

export const AppContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  users: [],
});

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [users] = useState([
    { id: 1, name: 'Олена' },
    { id: 2, name: 'Андрій' },
    { id: 3, name: 'Марія' },
  ]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const contextValue = {
    theme,
    toggleTheme,
    users,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};