import { colors } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { HeaderProps } from "@/types";
import React, { useContext } from "react";
import { StyleSheet, View } from "react-native";
import Typo from "./Typo";

const Header = ({ title = "", leftIcon, rightIcon, style }: HeaderProps) => {
  const { currentTheme } = useContext(ThemeContext);
  return (
    <View style={[styles.container, style]}>
      {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
      {title && (
        <Typo
          size={22}
          fontWeight={"600"}
          style={{
            textAlign: "center",
            width: leftIcon ? "82%" : "100%",
            color: currentTheme === "dark" ? colors.white : colors.black,
          }}
        >
          {title}
        </Typo>
      )}
      {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    flexDirection: "row",
  },
  leftIcon: {
    alignSelf: "flex-start",
  },
  rightIcon: {
    alignSelf: "flex-end",
  },
});
