import CustomButton from "@/components/Onboarding/CustomButton";
import Pagination from "@/components/Onboarding/Pagination";
import RenderItem from "@/components/Onboarding/RenderItem";
import ScreenWrapper from "@/components/ScreenWrapper";
import data from "@/constants/onboardingData";
import { spacingX, spacingY } from "@/constants/theme";
import { OnboardingData } from "@/types";
import React from "react";
import { FlatList, StyleSheet, View, ViewToken } from "react-native";
import Animated, {
  useAnimatedRef,
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";

const onboarding = () => {
  const flastListRef = useAnimatedRef<FlatList<OnboardingData>>();
  const flatListIndex = useSharedValue(0);
  const onViewableItemsChanged = ({
    viewableItems,
  }: {
    viewableItems: ViewToken[];
  }) => {
    if (viewableItems[0].index !== null) {
      flatListIndex.value = viewableItems[0].index;
    }
  };
  const x = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      x.value = event.contentOffset.x;
    },
  });
  return (
    <ScreenWrapper style={styles.container}>
      <Animated.FlatList
        ref={flastListRef}
        onScroll={onScroll}
        data={data}
        renderItem={({ item, index }) => {
          return <RenderItem item={item} index={index} x={x} />;
        }}
        keyExtractor={(item) => item.id.toString()}
        scrollEventThrottle={16}
        horizontal={true}
        bounces={false}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
      />
      <View style={styles.bottomContainer}>
        <Pagination data={data} x={x} />
        <CustomButton
          flatlistRef={flastListRef}
          flatlistIndex={flatListIndex}
          dataLength={data.length}
          x={x}
        />
      </View>
    </ScreenWrapper>
  );
};

export default onboarding;

const styles = StyleSheet.create({
  container: {
    // backgroundColor: "#F8E9B0",
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: spacingX._25,
    marginVertical: spacingY._25,
  },
});
