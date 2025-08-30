// import { TaskProvider } from "@/contexts/taskContext";
import { AuthProvider } from "@/contexts/authContext";
import { CommunityProvider } from "@/contexts/communityContext";
import ThemeProvider from "@/contexts/themeContext";
import { Stack } from "expo-router";
import * as Updates from "expo-updates";
import { useEffect } from "react";
import { Alert } from "react-native";

const StackLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(drawer)" />
    </Stack>
  );
};

export default function RootLayout() {
  useEffect(() => {
    async function checkForOTAUpdate() {
      try {
        const update = await Updates.checkForUpdateAsync();
        if (update.isAvailable) {
          Alert.alert(
            "Update available",
            "A new version of the app is ready. Would you like to reload now?",
            [
              { text: "Later", style: "cancel" },
              {
                text: "Reload",
                onPress: async () => {
                  try {
                    await Updates.fetchUpdateAsync();
                    await Updates.reloadAsync();
                  } catch (e) {
                    console.log("Error fetching or reloading update:", e);
                  }
                },
              },
            ]
          );
        }
      } catch (e) {
        console.log("Error checking for updates:", e);
      }
    }

    // Check on startup
    checkForOTAUpdate();

    // Optional: check periodically (every 5 minutes)
    const interval = setInterval(checkForOTAUpdate, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <ThemeProvider>
      <AuthProvider>
        <CommunityProvider>
          {/* <TaskProvider> */}
          <StackLayout />
          {/* </TaskProvider> */}
        </CommunityProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
