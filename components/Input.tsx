import { colors, radius, spacingX } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { InputProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import React, { useContext } from "react";
import { StyleSheet, TextInput, View } from "react-native";

const Input = (props: InputProps) => {
  const {currentTheme} = useContext(ThemeContext)
  return (
    <View
      style={[styles.container, props.containerStyle && props.containerStyle, {backgroundColor: currentTheme === 'dark' ? colors.neutral900 : colors.white,}]}
    >
      {props.icons && props.icons}
      <TextInput
        style={[styles.input, props.inputStyle, {color: currentTheme === 'dark' ? colors.white : colors.black}]}
        placeholderTextColor={colors.gray}
        ref={props.inputRef && props.inputRef}
        {...props}
      />
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: verticalScale(64),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius._17,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._15,
    gap: spacingX._10,
    elevation: 4,
  },
  input: {
    flex: 1,
    fontSize: verticalScale(14),
  },
});
