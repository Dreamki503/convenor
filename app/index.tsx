import ScreenWrapper from "@/components/ScreenWrapper";
import { supabase } from "@/config/supabaseClient";
import { colors } from "@/constants/theme";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";

export default function index() {
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      const { data } = await supabase.auth.getSession();
      const currentSession = data.session;

      if (!isMounted) return;

      setTimeout(() => {
        if (currentSession) {
          router.replace("/(tabs)/dashboard");
        } else {
          router.replace("/(auth)/onboarding");
        }
      }, 2000);
    }

    bootstrap();

    // Listen for auth state changes
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setTimeout(() => {
        if (!isMounted) return;

        if (session) {
          router.replace("/(tabs)/dashboard");
        } else {
          router.replace("/(auth)/onboarding");
        }
      }, 2000);
    });

    return () => {
      isMounted = false;
      sub.subscription.unsubscribe();
    };
  }, [router]);

  return (
    <ScreenWrapper
      style={{ backgroundColor: colors.primary, paddingTop: 0, marginTop: 0 }}
    >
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
