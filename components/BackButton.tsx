import { colors, radius } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { BackButtonProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { CaretLeftIcon } from "phosphor-react-native";
import React, { useContext } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

const BackButton = ({ style, iconSize = 26 }: BackButtonProps) => {
  const router = useRouter();
  const {currentTheme} = useContext(ThemeContext)
  return (
    <TouchableOpacity
      onPress={() => router.back()}
      style={[styles.button, style, {backgroundColor: currentTheme === 'dark' ? colors.neutral900 : colors.white,}]}
    >
      <CaretLeftIcon
        size={verticalScale(iconSize)}
        color={currentTheme === 'dark' ? colors.white : colors.black}
        weight="bold"
      />
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  button: {
    alignSelf: "flex-start",
    borderRadius: radius._12,
    borderCurve: "continuous",
    padding: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 3,
  },
});
