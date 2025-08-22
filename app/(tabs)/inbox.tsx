import Button from "@/components/Button";
import Header from "@/components/Header";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { spacingY } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { scale } from "@/utils/styling";
import React, { useContext } from "react";
import { StyleSheet, Switch, View } from "react-native";

const inbox = () => {
  const { currentTheme, toggleTheme, useSystemTheme } =
    useContext(ThemeContext);
  return (
    <ScreenWrapper>
      <Header title="Notifications" />
      <View
        style={{
          marginTop: spacingY._15,
          gap: scale(10),
          paddingHorizontal: spacingY._20,
        }}
      >
        <Switch
          value={currentTheme === "dark"}
          onValueChange={() =>
            toggleTheme(currentTheme === "light" ? "dark" : "light")
          }
        />
        <Button onPress={() => toggleTheme("light")}>
          <Typo>Light</Typo>
        </Button>
        <Button onPress={() => toggleTheme("dark")}>
          <Typo>Dark</Typo>
        </Button>
        <Button
          onPress={() => {
            useSystemTheme();
          }}
        >
          <Typo>System</Typo>
        </Button>
      </View>
    </ScreenWrapper>
  );
};

export default inbox;

const styles = StyleSheet.create({});
