import { colors } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { verticalScale } from "@/utils/styling";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { Image } from "expo-image";
import { router, usePathname } from "expo-router";
import { Drawer } from "expo-router/drawer";
import * as Icons from "phosphor-react-native";
import React, { useContext, useEffect } from "react";
import { StyleSheet, View } from "react-native";

const CustomDrawerContent = (props: any) => {
  const { currentTheme } = useContext(ThemeContext);
  const pathName = usePathname();

  useEffect(() => {
    console.log(pathName);
  }, [pathName]);

  return (
    <DrawerContentScrollView
      {...props}
      style={{
        backgroundColor: currentTheme === "dark" ? colors.black : colors.white,
      }}
    >
      <View>
        <Image
          source={require("../../assets/images/community.png")}
          style={{ width: verticalScale(100), height: verticalScale(100) }}
        />
      </View>
      <DrawerItem
        icon={({ color, size }) => (
          <Icons.CirclesFourIcon
            size={24}
            color={
              pathName === "/communityDashboard"
                ? colors.darkBlue
                : colors.black
            }
          />
        )}
        label={"Dashboard"}
        labelStyle={{
          color:
            pathName === "/communityDashboard" ? colors.darkBlue : colors.black,
        }}
        style={{
          backgroundColor:
            pathName === "/communityDashboard"
              ? colors.lightBlue
              : colors.white,
        }}
        onPress={() => {
          router.push("/(drawer)/communityDashboard");
        }}
      />
      <DrawerItem
        icon={({ color, size }) => (
          <Icons.CheckCircleIcon
            size={24}
            color={pathName === "/tasks" ? colors.darkBlue : colors.black}
          />
        )}
        label={"Tasks"}
        labelStyle={{
          color: pathName === "/tasks" ? colors.darkBlue : colors.black,
        }}
        style={{
          backgroundColor:
            pathName === "/tasks" ? colors.lightBlue : colors.white,
        }}
        onPress={() => {
          router.push("/(drawer)/tasks");
        }}
      />
      <DrawerItem
        icon={({ color, size }) => (
          <Icons.CalendarCheckIcon
            size={24}
            color={pathName === "/events" ? colors.darkBlue : colors.black}
          />
        )}
        label={"Events"}
        labelStyle={{
          color: pathName === "/events" ? colors.darkBlue : colors.black,
        }}
        style={{
          backgroundColor:
            pathName === "/events" ? colors.lightBlue : colors.white,
        }}
        onPress={() => {
          router.push("/(drawer)/events");
        }}
      />
      <DrawerItem
        icon={({ color, size }) => (
          <Icons.UsersThreeIcon
            size={24}
            color={pathName === "/members" ? colors.darkBlue : colors.black}
          />
        )}
        label={"Members"}
        labelStyle={{
          color: pathName === "/members" ? colors.darkBlue : colors.black,
        }}
        style={{
          backgroundColor:
            pathName === "/members" ? colors.lightBlue : colors.white,
        }}
        onPress={() => {
          router.push("/(drawer)/members");
        }}
      />
      <DrawerItem
        icon={({ color, size }) => (
          <Icons.GearIcon
            size={24}
            color={pathName === "/settings" ? colors.darkBlue : colors.black}
          />
        )}
        label={"Settings"}
        labelStyle={{
          color: pathName === "/settings" ? colors.darkBlue : colors.black,
        }}
        style={{
          backgroundColor:
            pathName === "/settings" ? colors.lightBlue : colors.white,
        }}
        onPress={() => {
          router.push("/(drawer)/settings");
        }}
      />
    </DrawerContentScrollView>
  );
};

const _layout = () => {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    />
  );
};

export default _layout;

const styles = StyleSheet.create({
  navItemLabel: {},
});
