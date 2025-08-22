import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { DashboardTaskProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Typo from "./Typo";

const TaskCard = ({ title, description, status, onPress }: DashboardTaskProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.taskContent}>
        <Typo>{title}</Typo>
      </View>
    </TouchableOpacity>
  );
};

export default TaskCard;

const styles = StyleSheet.create({
  card: {
    width: verticalScale(300),
    height: verticalScale(150),
    backgroundColor: colors.white,
    borderRadius: radius._20,
    marginBottom: spacingY._10,
    marginRight: spacingX._15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  taskContent: {
    padding: verticalScale(20),
    flexDirection: 'row',
  },
});
