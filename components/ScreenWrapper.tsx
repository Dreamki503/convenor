import { colors } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { ScreenWrapperProps } from "@/types";
import React, { useContext } from "react";
import { Dimensions, Platform, StatusBar, View } from "react-native";

const { height } = Dimensions.get("window");

const ScreenWrapper = ({ style, children }: ScreenWrapperProps) => {
  let paddingTop = Platform.OS == "ios" ? height * 0.06 : 50;
  const { currentTheme } = useContext(ThemeContext);
  return (
    <View
      style={[
        {
          paddingTop,
          flex: 1,
          backgroundColor:
            currentTheme === "dark" ? colors.black : colors.light,
        },
        style,
      ]}
    >
      <StatusBar
        backgroundColor="transparent"
        translucent
        barStyle={currentTheme === "dark" ? "light-content" : "dark-content"}
      />
      {children}
    </View>
  );
};

export default ScreenWrapper;
