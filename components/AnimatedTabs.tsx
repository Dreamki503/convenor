import { colors, spacingY } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import * as Icons from "phosphor-react-native";
import React from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

const AnimatedTabs = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const getIconByRouteName = (routeName: string, color: string) => {
    switch (routeName) {
      case "dashboard":
        return <Icons.HouseIcon size={30} color={color} />;
      case "inbox":
        return <Icons.MailboxIcon size={30} color={color} />;
      case "profile":
        return <Icons.UserIcon size={30} color={color} />;
      default:
        return <Icons.HouseIcon size={30} color={color} />;
    }
  };
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <AnimatedTouchableOpacity
            layout={LinearTransition.springify().mass(0.5)}
            key={route.name}
            onPress={onPress}
            style={[
              styles.tabItem,
              { backgroundColor: isFocused ? colors.lightBlue : "transparent" },
            ]}
          >
            {getIconByRouteName(
              route.name,
              isFocused ? colors.primary : colors.lightBlue
            )}
            {isFocused && (
              <Animated.Text
                entering={FadeIn.duration(200)}
                exiting={FadeOut.duration(200)}
                style={styles.text}
              >
                {label as string}
              </Animated.Text>
            )}
          </AnimatedTouchableOpacity>
        );
      })}
    </View>
  );
};

export default AnimatedTabs;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    height: Platform.OS == "ios" ? verticalScale(73) : verticalScale(55),
    backgroundColor: colors.white,
    borderTopColor: colors.graylight,
    borderTopWidth: 0.5,
  },
  tabItem: {
    marginBottom: Platform.OS == "ios" ? spacingY._10 : spacingY._5,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    // height: 36,
    paddingHorizontal: 14,
    borderRadius: 25,
  },
  text: {
    color: colors.primary,
    marginLeft: 8,
    fontWeight: "500",
  },
});
