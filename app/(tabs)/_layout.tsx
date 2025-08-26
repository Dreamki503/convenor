import CustomTabs from "@/components/CustomTabs";
import { ThemeContext } from "@/contexts/themeContext";
import { Tabs } from "expo-router";
import React, { useContext } from "react";
import { StyleSheet } from "react-native";

const _layout = () => {
  const { currentTheme } = useContext(ThemeContext);

  return (
    <Tabs
      tabBar={(props) => <CustomTabs {...props} currentTheme={currentTheme} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="dashboard" options={{ title: "Home" }} />
      <Tabs.Screen name="calendar" options={{ title: "Calendar" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
};

export default _layout;

const styles = StyleSheet.create({});
