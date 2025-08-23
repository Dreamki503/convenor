import ScreenWrapper from "@/components/ScreenWrapper";
import SpaceCard from "@/components/SpaceCard";
import TaskCard from "@/components/taskCard";
import Typo from "@/components/Typo";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/contexts/authContext";
import { useSpace } from "@/contexts/spaceContext";
import { ThemeContext } from "@/contexts/themeContext";
import { scale, verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import * as Icons from 'phosphor-react-native';
import React, { useContext } from "react";
import { Dimensions, FlatList, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

const { height } = Dimensions.get("window");

type MetricProps = {
  icon: string;
  value: string;
  title: string;
}

const Dashboard = () => {
  const { currentTheme } = useContext(ThemeContext);
  const {user} = useAuth();
  const { createSpace, spaces, getUserSpaces, joinSpace } = useSpace();

  const router = useRouter()

  const spaceData = [
    ...spaces,
    { id: "1", title: "Frequentia", image: require("../../assets/images/onboarding1.png") },
    { id: "2", title: "Cybernetics", image: require("../../assets/images/onboarding2.png") },
    { id: "3", title: "Student Council", image: require("../../assets/images/onboarding3.png") },
  ];

  const taskData = [
    { id: "1", title: "Frequentia", description: "Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum", status: "pending"},
    { id: "2", title: "Cybernetics", description: "Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum", status: "ongoing" },
    { id: "3", title: "Student Council", description: "Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum", status: "completed" },
  ];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
        case 'spaces':
            return <Icons.UsersIcon size={24} color="#4C6FFF" weight="regular" />;
        case 'completed':
            return <Icons.CheckCircleIcon size={24} color="#10B981" weight="regular" />;
        case 'active':
            return <Icons.ClockIcon size={24} color="#F59E0B" weight="regular" />
        case 'events':
            return <Icons.ClockIcon size={24} color="#F59E0B" weight="regular" />
        default:
            return <Icons.UsersIcon size={24} color="#4C6FFF" weight="regular" />;
    }
};

  const MetricCards = ({icon, value, title}: MetricProps) => {
    return (
          <View style={[styles.metricCard,{backgroundColor: currentTheme === 'dark' ? colors.neutral700 : colors.white}]}>
            <View style={styles.metricIcon}>
              {getIconComponent(icon)}
            </View>
            <Typo style={styles.metricValue}>{value}</Typo>
            <Typo size={15} style={{color: currentTheme === 'dark' ? colors.graylight : '#6B7280', textAlign: "center",}} fontWeight={"500"}>{title}</Typo>
          </View>
    )
  }

  return (
    <ScreenWrapper style={{paddingTop: 0, marginTop: 0}}>
      <View style={styles.container}>
          <View style={[styles.header,{backgroundColor: currentTheme === 'dark' ? colors.neutral700 : colors.white, borderBottomColor: currentTheme === 'dark' ? colors.neutral800 : "#E5E7EB"}]}>
            <View style={styles.welcomeText}>
              <Typo size={30} fontWeight={"800"} color={colors.darkBlue}>
                Good morning,
              </Typo>
              <Typo size={24} fontWeight={"600"} color={colors.darkBlue}>
                {user?.name}
              </Typo>
            </View>
            <TouchableOpacity style={styles.bellContainer}>
              <Icons.BellIcon size={28} color={colors.white} weight="fill"  />
            </TouchableOpacity>
        </View>
        <ScrollView>

        {/* Metrics */}
        <View style={styles.metricsContainer}>
          <View style={styles.metricSection}>
          <MetricCards title={"Active Spaces"} value = {"10"} icon={'spaces'} />
          <MetricCards title={"Completed Tasks"} value = {"10"} icon={'completed'} />
          </View>
          <View style={styles.metricSection}>
          <MetricCards title={"Active Tasks"} value = {"10"} icon={'active'} />
          <MetricCards title={"Upcoming Events"} value = {"10"} icon={'events'} />
          </View>
        </View>

        {/* Tasks */}
        <View style={styles.itemContainer}>
          <View style={styles.itemHeader}>
            <Typo size={24} fontWeight={"600"}>Tasks</Typo>
            <TouchableOpacity style={{backgroundColor: colors.primary, padding: scale(5), borderRadius: 100}}>
              <Icons.ArrowRightIcon size={30} color={colors.white} weight="bold" />
            </TouchableOpacity>
          </View>
        <FlatList
          data={taskData}
          keyExtractor={(item, index) =>
            item?.id?.toString() ?? `empty-${index}`
          }
          renderItem={({ item }) => {
            if (!item) return null;

            return(
              <TaskCard
                title={item.title}
                description={item.description}
                status={item.status}
                onPress={() =>
                  router.push({
                    pathname: "/(modals)/spaceModal",
                    params: { spaceId: item.id },
                  })
                }
              />
            )
          }}
          scrollEventThrottle={16}
          horizontal={true}
          bounces={false}
          pagingEnabled={false}
          decelerationRate="fast"
          snapToAlignment="start"
          snapToInterval={verticalScale(300) + spacingX._15}
          contentContainerStyle={{ paddingHorizontal: spacingX._20 }}
          showsHorizontalScrollIndicator={false}
        />
        </View>

        {/* Spaces */}
        <View style={styles.itemContainer}>
          <View style={styles.itemHeader}>
            <Typo size={24} fontWeight={"600"}>Spaces</Typo>
            <TouchableOpacity style={{backgroundColor: colors.primary, height: verticalScale(40),width: verticalScale(40), justifyContent: 'center', alignItems: 'center', borderRadius: 100}}>
              <Icons.PlusIcon size={26} color={colors.white} weight="bold"/>
            </TouchableOpacity>
          </View>
        <FlatList
          data={spaceData}
          keyExtractor={(item, index) =>
            item?.id?.toString() ?? `empty-${index}`
          }
          renderItem={({ item }) => {
            if (!item) return null;

            return(
              <SpaceCard
                title={item.title}
                image={item.image}
                onPress={() =>
                  router.push({
                    pathname: "/(modals)/spaceModal",
                    params: { spaceId: item.id },
                  })
                }
              />
            )
          }}
          scrollEventThrottle={16}
          horizontal={true}
          bounces={false}
          pagingEnabled={false}
          decelerationRate="fast"
          snapToAlignment="start"
          snapToInterval={verticalScale(300) + spacingX._15}
          contentContainerStyle={{ paddingHorizontal: spacingX._20 }}
          showsHorizontalScrollIndicator={false}
        />
        </View>          

        </ScrollView>

      </View>
    </ScreenWrapper>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    gap: 5,
    paddingTop: Platform.OS == "ios" ? height * 0.06 : 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    paddingHorizontal: spacingX._20,
    paddingBottom: spacingY._10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  welcomeText: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  bellContainer: {
    marginTop: spacingY._10,
    height: verticalScale(45),
    width: verticalScale(45),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 100,
  },
  metricsContainer: {
    marginTop: spacingY._15,
    marginBottom: spacingY._10,
    gap: scale(10),
    paddingHorizontal: spacingX._20,
  },
  metricSection: {
    gap: scale(10),
    flexDirection: 'row'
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
  itemContainer: {
    marginBottom: spacingY._7,
    marginTop: spacingY._7,
    paddingHorizontal: spacingX._20,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacingY._15,
  }
});
