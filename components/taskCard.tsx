import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { ThemeContext } from "@/contexts/themeContext";
import { DashboardTaskProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import * as Icons from 'phosphor-react-native';
import React, { useContext } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Typo from "./Typo";

const TaskCard = ({ title, description, status, onPress }: DashboardTaskProps) => {
  const {currentTheme} = useContext(ThemeContext)

  const getStatusColor = (status: string | null | undefined) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return colors.darkRed;
      case 'ongoing':
        return colors.darkYellow;
      case 'completed':
        return colors.darkGreen;
      default:
        return colors.darkRed;
    }
  };

  const getStatusBackgroundColor = (status: string | null | undefined) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return colors.lightRed;
      case 'ongoing':
        return colors.lightYellow;
      case 'completed':
        return colors.lightGreen;
      default:
        return colors.lightRed;
    }
  };

  const capitalizeFirstLetter = (text: string | null | undefined) => {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  };

  return (
    <TouchableOpacity style={[styles.card, {backgroundColor: currentTheme === 'dark' ? colors.neutral900 : colors.white}]} onPress={onPress}>
      <View style={styles.taskContent}>

        {/* task header */}
        <View style={styles.taskHeader}>

        <Typo size={26} fontWeight={"700"} style={{width: verticalScale(160), marginRight: verticalScale(5)}} >{title}</Typo>

        <View style={[styles.statusSection, { backgroundColor: getStatusBackgroundColor(status), borderColor: getStatusColor(status) }]}>
          <Typo size={16} fontWeight={"500"} style={{color: getStatusColor(status)}} >{capitalizeFirstLetter(status)}</Typo>
        </View>
        </View>
        
        {/* description */}
        <Typo size={20} textProps={{numberOfLines: 2}} fontWeight={"400"} style={{color: currentTheme === 'dark' ? colors.light : colors.grayDark, marginBottom: spacingY._7}}>{description}</Typo>

        {/* task footer */}
        <View style={styles.taskFooter}>
          <View style={{flexDirection: 'row'}}>
          <View style={styles.footerIcon}>
          <Icons.UsersThreeIcon size={22} color={colors.darkBlue}/>
          </View>
          <Typo size={15} fontWeight={"600"} style={{alignSelf: 'center', color: currentTheme === 'dark' ? colors.light : colors.gray}}>10</Typo>
          </View>
          <Typo size={15} fontWeight={"600"} style={{color: currentTheme === 'dark' ? colors.light : colors.gray}}>Due Dec 20</Typo>
        </View>

        </View>
    </TouchableOpacity>
  );
};

export default TaskCard;

const styles = StyleSheet.create({
  card: {
    width: verticalScale(300),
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
    flex: 1,
    padding: verticalScale(20),
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacingY._7
  },
  statusSection:{
    alignSelf: 'center',
     paddingHorizontal: spacingX._7,
     paddingVertical: spacingY._5,
     borderRadius: radius._10,
     borderWidth: 1
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacingY._7
  },
  footerIcon: {
    height: verticalScale(35),
    width: verticalScale(35),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.lightBlue,
    borderRadius: 100,
    borderColor: colors.darkBlue,
    borderWidth: 1,
    marginRight: spacingX._7
  }
});
