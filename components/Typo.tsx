import { colors } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { TypoProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import React, { useContext } from "react";
import { Text, TextStyle } from "react-native";

const Typo = ({
  size,
  color = colors.white,
  fontWeight = "400",
  children,
  style,
  textProps = {},
}: TypoProps) => {
  const { currentTheme } = useContext(ThemeContext);
  const textStyle: TextStyle = {
    fontSize: size ? verticalScale(size) : verticalScale(18),
    color: currentTheme === "dark" ? colors.white : colors.black,
    fontWeight,
  };
  return (
    <Text
      style={[textStyle, style]}
      {...textProps}
      numberOfLines={textProps.numberOfLines || 1}
      ellipsizeMode="tail"
    >
      {children}
    </Text>
  );
};

export default Typo;
