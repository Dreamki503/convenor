import Header from "@/components/Header";
import ScreenWrapper from "@/components/ScreenWrapper";
import { ThemeContext } from "@/contexts/themeContext";
import React, { useContext } from "react";
import { StyleSheet } from "react-native";

const inbox = () => {
  const { currentTheme, toggleTheme, useSystemTheme } =
    useContext(ThemeContext);
  return (
    <ScreenWrapper>
      <Header title="Calendar" />
    </ScreenWrapper>
  );
};

export default inbox;

const styles = StyleSheet.create({});
