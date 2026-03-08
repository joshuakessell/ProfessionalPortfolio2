import { createContext, useContext, useEffect, useState } from "react";

// Define theme type
type Theme = "light" | "dark";

// Props for ThemeProvider component
type ThemeProviderProps = {
  children: React.ReactNode;
};

// Create context for theme and motion
type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});

// Theme provider component
export function ThemeProvider({ children }: ThemeProviderProps) {
  // Get initial theme from localStorage or default to "light"
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";
    const savedTheme = localStorage.getItem("theme");
    return (savedTheme === "dark" || savedTheme === "light") ? savedTheme : "light";
  });

  // Update document class when theme changes
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    
    // Debug logging to help troubleshoot
    console.log('Theme changed to:', theme);
    console.log('Document classes:', root.className);
  }, [theme]);

  // Toggle between light and dark themes
  function toggleTheme() {
    console.log('Real toggleTheme called, current theme:', theme);
    setTheme(prevTheme => {
      const newTheme = prevTheme === "light" ? "dark" : "light";
      console.log('Toggling from', prevTheme, 'to', newTheme);
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", newTheme);
        console.log('Saved to localStorage:', newTheme);
      }
      return newTheme;
    });
  }

  const value = { 
    theme, 
    toggleTheme
  };
  
  console.log('Provider value:', value);
  console.log('toggleTheme function:', toggleTheme);
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook to use theme
export function useTheme() {
  const context = useContext(ThemeContext);
  return context;
}
