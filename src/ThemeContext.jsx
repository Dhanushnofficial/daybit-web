import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        setDarkMode,
      }}
    >
      <div
        className={
          darkMode
            ? "dark bg-black text-white"
            : "bg-white text-black"
        }
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () =>
  useContext(ThemeContext);