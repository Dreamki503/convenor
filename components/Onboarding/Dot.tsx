import { colors } from "@/constants/theme";
import { DotProps } from "@/types";
import React from "react";
import { StyleSheet, useWindowDimensions } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";

const Dot = ({ index, x }: DotProps) => {
  const { width: SCREEN_WIDTH } = useWindowDimensions();
  const animatedDotStyle = useAnimatedStyle(() => {
    const widthAnimation = interpolate(
      x.value,
      [
        (index - 1) * SCREEN_WIDTH,
        index * SCREEN_WIDTH,
        (index + 1) * SCREEN_WIDTH,
      ],
      [10, 20, 10],
      Extrapolation.CLAMP
    );
    const opacityAnimation = interpolate(
      x.value,
      [
        (index - 1) * SCREEN_WIDTH,
        index * SCREEN_WIDTH,
        (index + 1) * SCREEN_WIDTH,
      ],
      [0.5, 1, 0.5],
      Extrapolation.CLAMP
    );
    return {
      width: widthAnimation,
      opacity: opacityAnimation,
    };
  });
  return <Animated.View style={[styles.dot, animatedDotStyle]} />;
};

export default Dot;

const styles = StyleSheet.create({
  dot: {
    width: 10,
    height: 10,
    backgroundColor: colors.darkBlue,
    marginHorizontal: 10,
    borderRadius: 5,
  },
});
