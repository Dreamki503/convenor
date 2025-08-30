import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { MetricProps } from "@/types";
import { scale, verticalScale } from "@/utils/styling";
import { DrawerToggleButton } from "@react-navigation/drawer";
import { useLocalSearchParams } from "expo-router";
import * as Icons from "phosphor-react-native";
import React, { useContext, useState } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

const dashboardScreen = () => {
  const { communityId, name, refCode, image, members } = useLocalSearchParams();
  const { currentTheme } = useContext(ThemeContext);
  const [loading, setIsLoading] = useState(false);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "members":
        return <Icons.UsersIcon size={24} color="#4C6FFF" weight="regular" />;
      case "completed":
        return (
          <Icons.CheckCircleIcon size={24} color="#10B981" weight="regular" />
        );
      case "active":
        return <Icons.ClockIcon size={24} color="#F59E0B" weight="regular" />;
      case "events":
        return (
          <Icons.CalendarIcon
            size={24}
            color={colors.darkBlue}
            weight="regular"
          />
        );
      default:
        return <Icons.UsersIcon size={24} color="#4C6FFF" weight="regular" />;
    }
  };

  const MetricCards = ({ icon, value, title }: MetricProps) => {
    return (
      <View
        style={[
          styles.metricCard,
          {
            backgroundColor:
              currentTheme === "dark" ? colors.neutral900 : colors.white,
          },
        ]}
      >
        <View style={styles.metricIcon}>{getIconComponent(icon)}</View>
        <Typo style={styles.metricValue}>{value}</Typo>
        <Typo
          size={15}
          style={{
            color: currentTheme === "dark" ? colors.graylight : "#6B7280",
            textAlign: "center",
          }}
          fontWeight={"500"}
        >
          {title}
        </Typo>
      </View>
    );
  };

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
            {name}
          </Typo>
        </View>
        <ScrollView>
          {/* Metrics */}
          <View style={styles.metricsContainer}>
            <View style={styles.metricSection}>
              <MetricCards
                title={"Members"}
                value={members?.toString()}
                icon={"members"}
              />
              <MetricCards
                title={"Completed Tasks"}
                value={"10"}
                icon={"completed"}
              />
            </View>
            <View style={styles.metricSection}>
              <MetricCards
                title={"Active Tasks"}
                value={"10"}
                icon={"active"}
              />
              <MetricCards
                title={"Upcoming Events"}
                value={"10"}
                icon={"events"}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default dashboardScreen;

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
  metricsContainer: {
    marginTop: spacingY._15,
    marginBottom: spacingY._10,
    gap: scale(10),
    paddingHorizontal: spacingX._20,
  },
  metricSection: {
    gap: scale(10),
    flexDirection: "row",
  },
  metricCard: {
    flex: 1,
    borderRadius: radius._20,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  metricIcon: {
    width: verticalScale(40),
    height: verticalScale(40),
    borderRadius: 20,
    backgroundColor: "#F8F9FA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },
});
