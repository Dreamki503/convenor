import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { DrawerToggleButton } from "@react-navigation/drawer";
import React, { useContext } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

const Tasks = () => {
  const { currentTheme } = useContext(ThemeContext);
  return (
    <ScreenWrapper style={{ paddingTop: 0, marginTop: 0 }}>
      <View style={styles.container}>
        <View
          style={[
            styles.header,
            {
              backgroundColor:
                currentTheme === "dark" ? colors.neutral900 : colors.white,
              borderBottomColor:
                currentTheme === "dark" ? colors.neutral800 : "#E5E7EB",
            },
          ]}
        >
          <View style={{ alignSelf: "flex-start" }}>
            <DrawerToggleButton
              tintColor={currentTheme === "dark" ? colors.white : colors.black}
            />
          </View>
          <Typo
            size={26}
            fontWeight={"700"}
            style={{ width: "70%", textAlign: "center" }}
          >
            Tasks
          </Typo>
        </View>
        <ScrollView></ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default Tasks;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: "100%",
    alignItems: "center",
    paddingTop: Platform.OS == "ios" ? height * 0.06 : 50,
    flexDirection: "row",
    borderBottomWidth: 1,
    paddingHorizontal: spacingX._10,
    paddingBottom: spacingY._10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
