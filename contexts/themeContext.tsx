import { ThemeContextType } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, ReactNode, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

export const ThemeContext = createContext<ThemeContextType>({
  isSystemTheme: false,
  currentTheme: "light",
  toggleTheme: () => {},
  useSystemTheme: () => {},
});

const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const colorScheme = useColorScheme();
  const [theme, setTheme] = useState<string>("light");
  const [systemTheme, setSystemTheme] = useState<boolean>(false);

  useEffect(() => {
    const getTheme = async () => {
      try {
        const savedThemeObject = await AsyncStorage.getItem("theme");
        const savedThemeObjectData = JSON.parse(savedThemeObject!);

        if (savedThemeObject) {
          setTheme(savedThemeObjectData.mode);
          setSystemTheme(savedThemeObjectData.system);
        }
      } catch (error) {
        console.log("Error in loading theme.", error);
      }
    };

    getTheme();
  }, []);

  useEffect(() => {
    if (colorScheme && systemTheme) {
      const themeObject = {
        mode: colorScheme,
        system: true,
      };
      AsyncStorage.setItem("theme", JSON.stringify(themeObject));
      setTheme(colorScheme);
      setSystemTheme(true);
    }
  }, [colorScheme]);

  const toggleTheme = (newTheme: string) => {
    const themeObject = {
      mode: newTheme,
      system: false,
    };
    AsyncStorage.setItem("theme", JSON.stringify(themeObject));
    setTheme(newTheme);
    setSystemTheme(false);
  };

  const useSystemTheme = () => {
    if (colorScheme) {
      const themeObject = {
        mode: colorScheme,
        system: true,
      };
      AsyncStorage.setItem("theme", JSON.stringify(themeObject));
      setTheme(colorScheme);
      setSystemTheme(true);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        currentTheme: theme,
        toggleTheme,
        useSystemTheme,
        isSystemTheme: systemTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
