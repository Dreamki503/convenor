import { colors, spacingY } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import * as Icons from "phosphor-react-native";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";

interface CustomTabsProps extends BottomTabBarProps {
  currentTheme?: "light" | "dark";
}

export default function CustomTabs({
  state,
  descriptors,
  navigation,
  currentTheme = "light",
}: CustomTabsProps) {
  const tabbarIcons: any = {
    dashboard: (isFocused: boolean) => (
      <Icons.HouseIcon
        size={verticalScale(30)}
        weight="fill"
        color={
          isFocused
            ? colors.primary
            : currentTheme === "dark"
            ? colors.white
            : colors.gray
        }
      />
    ),
    calendar: (isFocused: boolean) => (
      <Icons.CalendarCheckIcon
        size={verticalScale(30)}
        weight="fill"
        color={
          isFocused
            ? colors.primary
            : currentTheme === "dark"
            ? colors.white
            : colors.gray
        }
      />
    ),
    profile: (isFocused: boolean) => (
      <Icons.UserIcon
        size={verticalScale(30)}
        weight="fill"
        color={
          isFocused
            ? colors.primary
            : currentTheme === "dark"
            ? colors.white
            : colors.gray
        }
      />
    ),
  };
  return (
    <View
      style={[
        styles.tabbar,
        {
          backgroundColor:
            currentTheme === "dark" ? colors.black : colors.white,
          borderTopColor:
            currentTheme === "dark" ? colors.neutral800 : colors.graylight,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label: any =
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

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.name}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabbarItem}
          >
            {tabbarIcons[route.name] && tabbarIcons[route.name](isFocused)}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabbar: {
    flexDirection: "row",
    width: "100%",
    height: Platform.OS == "ios" ? verticalScale(73) : verticalScale(65),
    justifyContent: "space-around",
    alignItems: "center",
    borderTopColor: colors.graylight,
    borderTopWidth: 1,
  },
  tabbarItem: {
    marginBottom: Platform.OS == "ios" ? spacingY._10 : spacingY._5,
    justifyContent: "center",
    alignItems: "center",
  },
});
