import Button from "@/components/Button";
import CommunityCard from "@/components/CommunityCard";
import Input from "@/components/Input";
import ScreenWrapper from "@/components/ScreenWrapper";
import TaskCard from "@/components/taskCard";
import Typo from "@/components/Typo";
import { supabase } from "@/config/supabaseClient";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/contexts/authContext";
import { useCommunity } from "@/contexts/communityContext";
import { ThemeContext } from "@/contexts/themeContext";
import { CommunityType, MetricProps } from "@/types";
import { scale, verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import * as Icons from "phosphor-react-native";
import React, { useContext, useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

const Dashboard = () => {
  const { currentTheme } = useContext(ThemeContext);
  const { user } = useAuth();
  const { getCommunities, createCommunity } = useCommunity();
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalCreateVisible, setModalCreateVisible] = useState(false);
  const [modalJoinVisible, setModalJoinVisible] = useState(false);
  const [communityData, setCommunityData] = useState<CommunityType[]>([]);

  const router = useRouter();

  useEffect(() => {
    const fetchSpaces = async () => {
      const data = await getCommunities(); // getSpaces returns array
      setCommunityData(data);
    };
    fetchSpaces();

    const subscription = supabase
      .channel(`public:community_members:user_id=eq.${user?.uid}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "community_members",
          filter: `user_id=eq.${user?.uid}`,
        },
        () => fetchSpaces() // refetch communities when a new row is inserted
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const openCreate = () => {
    setModalCreateVisible(true);
    closeModal();
  };
  const closeCreate = () => {
    setModalCreateVisible(false);
  };

  const openJoin = () => {
    setModalJoinVisible(true);
    closeModal();
  };

  const closeJoin = () => {
    setModalJoinVisible(false);
  };

  const handleAddSpace = async () => {
    if (!title.trim()) {
      alert("Please enter a title");
      return;
    }

    setIsLoading(true);
    const res = await createCommunity(title, user?.uid);
    setIsLoading(false);
    closeCreate();
    setTitle("");

    if (!res.success) {
      console.log(res.msg || "Failed to create");
    } else {
      console.log("Created successfully!");
    }
  };

  // const handleJoinSpace = async () => {
  //   if (!currentUser) {
  //     Alert.alert("You must be logged in to join a space.");
  //     return;
  //   }

  //   setIsLoading(true);
  //   const res = await joinSpace(code.trim(), currentUser.uid);
  //   setIsLoading(false);
  //   closeJoin();
  //   setCode("");

  //   if (!res.success) {
  //     console.log(res.msg || "Failed to join");
  //   } else {
  //     console.log("Joined successfully!");
  //   }
  // };

  // const communityData = [
  //   ...communities,
  //   {
  //     id: "1",
  //     title: "Frequentia",
  //     image: require("../../assets/images/onboarding1.png"),
  //   },
  //   {
  //     id: "2",
  //     title: "Cybernetics",
  //     image: require("../../assets/images/onboarding2.png"),
  //   },
  //   {
  //     id: "3",
  //     title: "Student Council",
  //     image: require("../../assets/images/onboarding3.png"),
  //   },
  // ];

  const taskData = [
    {
      id: "1",
      title: "Frequentia",
      description:
        "Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum",
      status: "pending",
    },
    {
      id: "2",
      title: "Cybernetics",
      description:
        "Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum",
      status: "ongoing",
    },
    {
      id: "3",
      title: "Student Council",
      description:
        "Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum Loreum Ipsum",
      status: "completed",
    },
  ];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "communities":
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
          <View style={styles.welcomeText}>
            <Typo size={30} fontWeight={"800"} color={colors.darkBlue}>
              Good morning,
            </Typo>
            <Typo size={24} fontWeight={"600"} color={colors.darkBlue}>
              {user?.name}
            </Typo>
          </View>
          <TouchableOpacity style={styles.bellContainer}>
            <Icons.BellIcon size={28} color={colors.white} weight="fill" />
          </TouchableOpacity>
        </View>
        <ScrollView>
          {/* Metrics */}
          <View style={styles.metricsContainer}>
            <View style={styles.metricSection}>
              <MetricCards
                title={"Active Communities"}
                value={communityData?.length.toString()}
                icon={"communities"}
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
                value={taskData?.length.toString()}
                icon={"active"}
              />
              <MetricCards
                title={"Upcoming Events"}
                value={"10"}
                icon={"events"}
              />
            </View>
          </View>

          {/* Tasks */}
          <View style={styles.itemContainer}>
            <View style={styles.itemHeader}>
              <Typo size={24} fontWeight={"600"}>
                Tasks
              </Typo>
              <TouchableOpacity
                style={{
                  backgroundColor: colors.primary,
                  padding: scale(5),
                  borderRadius: 100,
                }}
              >
                <Icons.ArrowRightIcon
                  size={30}
                  color={colors.white}
                  weight="bold"
                />
              </TouchableOpacity>
            </View>
            <FlatList
              data={taskData}
              keyExtractor={(item, index) =>
                item?.id?.toString() ?? `empty-${index}`
              }
              renderItem={({ item }) => {
                if (!item) return null;

                return (
                  <TaskCard
                    title={item.title}
                    description={item.description}
                    status={item.status}
                    onPress={() =>
                      router.push({
                        pathname: "/(drawer)/communityDashboard",
                      })
                    }
                  />
                );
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
              <Typo size={24} fontWeight={"600"}>
                Communities
              </Typo>
              <TouchableOpacity
                onPress={openModal}
                style={{
                  backgroundColor: colors.primary,
                  height: verticalScale(40),
                  width: verticalScale(40),
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 100,
                }}
              >
                <Icons.PlusIcon size={26} color={colors.white} weight="bold" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={communityData}
              keyExtractor={(item, index) =>
                item?.id?.toString() ?? `empty-${index}`
              }
              renderItem={({ item }) => {
                if (!item) return null;

                return (
                  <CommunityCard
                    title={item.name}
                    image={item.image_url}
                    onPress={() =>
                      router.push({
                        pathname: "/(drawer)/communityDashboard",
                        params: {
                          communityId: item.id,
                          name: item.name,
                          refCode: item.ref_code,
                          image: item.image_url,
                          members: item.num_members,
                        },
                      })
                    }
                  />
                );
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

        {/* card modal */}
        <Modal
          visible={modalVisible}
          onRequestClose={closeModal}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalContainer}>
            <View
              style={[
                styles.modalForm,
                {
                  backgroundColor:
                    currentTheme === "dark" ? colors.neutral700 : colors.white,
                },
              ]}
            >
              <View
                style={{
                  gap: 5,
                  marginTop: spacingY._5,
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Typo
                  size={20}
                  fontWeight={"800"}
                  style={{ marginLeft: spacingX._20 }}
                >
                  Let's Get Started
                </Typo>
                <TouchableOpacity onPress={closeModal}>
                  <Icons.XIcon
                    size={18}
                    color={
                      currentTheme === "dark" ? colors.white : colors.black
                    }
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.modalBtn}>
                <Button onPress={openCreate}>
                  <Typo style={{ color: colors.white }}>Create a Space</Typo>
                </Button>
                <Button onPress={openJoin}>
                  <Typo style={{ color: colors.white }}>Join a Space</Typo>
                </Button>
              </View>
            </View>
          </View>
        </Modal>

        {/* create space modal */}
        <Modal
          visible={modalCreateVisible}
          onRequestClose={closeCreate}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalContainer}>
            <View
              style={[
                styles.modalForm,
                {
                  backgroundColor:
                    currentTheme === "dark" ? colors.neutral700 : colors.white,
                },
              ]}
            >
              <View
                style={{
                  gap: 5,
                  marginTop: spacingY._5,
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Typo
                  size={20}
                  fontWeight={"800"}
                  style={{ marginLeft: spacingX._20 }}
                >
                  Almost there...
                </Typo>
                <TouchableOpacity onPress={closeCreate}>
                  <Icons.XIcon
                    size={18}
                    color={
                      currentTheme === "dark" ? colors.white : colors.black
                    }
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.modalBtn}>
                <Input
                  placeholder="Enter space title"
                  value={title}
                  onChangeText={setTitle}
                />
                <Button onPress={handleAddSpace} loading={isLoading}>
                  <Typo style={{ color: colors.white }}>Create</Typo>
                </Button>
              </View>
            </View>
          </View>
        </Modal>

        {/* Join space modal */}
        <Modal
          visible={modalJoinVisible}
          onRequestClose={closeJoin}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalContainer}>
            <View
              style={[
                styles.modalForm,
                {
                  backgroundColor:
                    currentTheme === "dark" ? colors.neutral700 : colors.white,
                },
              ]}
            >
              <View
                style={{
                  gap: 5,
                  marginTop: spacingY._5,
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Typo
                  size={20}
                  fontWeight={"800"}
                  style={{ marginLeft: spacingX._20 }}
                >
                  Almost there...
                </Typo>
                <TouchableOpacity onPress={closeJoin}>
                  <Icons.XIcon
                    size={18}
                    color={
                      currentTheme === "dark" ? colors.white : colors.black
                    }
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.modalBtn}>
                <Input
                  placeholder="Enter space code"
                  value={code}
                  onChangeText={setCode}
                />
                <Button onPress={() => {}} loading={isLoading}>
                  <Typo style={{ color: colors.white }}>Join</Typo>
                </Button>
              </View>
            </View>
          </View>
        </Modal>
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
    flexDirection: "row",
    justifyContent: "space-between",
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
    justifyContent: "center",
    alignItems: "flex-start",
  },
  bellContainer: {
    marginTop: spacingY._10,
    height: verticalScale(45),
    width: verticalScale(45),
    justifyContent: "center",
    alignItems: "center",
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
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalForm: {
    width: verticalScale(350),
    height: verticalScale(250),
    borderRadius: radius._30,
    borderCurve: "continuous",
    justifyContent: "center",
    gap: spacingY._20,
    paddingHorizontal: spacingX._20,
    elevation: 4,
  },
  modalBtn: {
    gap: spacingY._20,
    paddingHorizontal: spacingX._15,
  },
});
