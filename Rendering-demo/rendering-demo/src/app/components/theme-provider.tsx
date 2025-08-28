"use client";

import React from "react";

type Theme = {
  colors: {
    primary: string;
    secondary: string;
  };
};

const defaultTheme: Theme = {
  colors: {
    primary: "#007bff",
    secondary: "#6c757d",
  },
};

const themeContext = React.createContext<Theme>(defaultTheme);
const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <themeContext.Provider value={defaultTheme}>
        {children}
      </themeContext.Provider>
    </>
  );
};

export default ThemeProvider;

export const useTheme = () => React.useContext(themeContext);
