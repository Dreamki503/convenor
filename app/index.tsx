import ScreenWrapper from "@/components/ScreenWrapper";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";

export default function index() {
  const router = useRouter();
  useEffect(() => {
    setTimeout(() => {
      // router.push("/(auth)/onboarding");
    }, 2000);
  }, []);
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Image
          style={styles.logo}
          resizeMode="contain"
          source={require("../assets/images/logo.png")}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    height: "20%",
    aspectRatio: 1,
  },
});
