import Header from "@/components/Header";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import * as Icons from "phosphor-react-native";
import React from "react";
import { StyleSheet } from "react-native";

const Dashboard = () => {
  return (
    <ScreenWrapper>
      <Header
        title="Dashboard"
        leftIcon={
          <Icons.ListIcon size={verticalScale(30)} color={colors.gray} />
        }
      />
      <Typo>This is the Dashboard</Typo>
    </ScreenWrapper>
  );
};

export default Dashboard;

const styles = StyleSheet.create({});
