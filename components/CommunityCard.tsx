import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { getCommunityImage } from "@/services/imageServices";
import { SpaceProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import { Image } from "expo-image";
import * as Icons from "phosphor-react-native";
import React, { useContext } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Typo from "./Typo";

const CommunityCard = ({ title, image, onPress }: SpaceProps) => {
  const { currentTheme } = useContext(ThemeContext);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor:
            currentTheme === "dark" ? colors.neutral900 : colors.white,
        },
      ]}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image
          source={getCommunityImage(image)}
          style={styles.image}
          contentFit="cover"
          transition={100}
        />
      </View>
      <View style={styles.spaceContent}>
        <View
          style={{
            alignSelf: "center",
            padding: verticalScale(10),
            marginRight: spacingX._5,
            backgroundColor: colors.lightBlue,
            borderRadius: 100,
          }}
        >
          <Icons.HashIcon size={20} color={colors.darkBlue} weight="bold" />
        </View>
        <Typo
          size={20}
          fontWeight={"600"}
          style={{
            alignSelf: "center",
            color: currentTheme === "dark" ? colors.light : colors.gray,
          }}
        >
          {title}
        </Typo>
      </View>
    </TouchableOpacity>
  );
};

export default CommunityCard;

const styles = StyleSheet.create({
  card: {
    width: verticalScale(300),
    height: verticalScale(250),
    borderRadius: radius._20,
    marginBottom: spacingY._10,
    marginRight: spacingX._15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    aspectRatio: 16 / 9,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  spaceContent: {
    padding: verticalScale(20),
    flexDirection: "row",
  },
});
