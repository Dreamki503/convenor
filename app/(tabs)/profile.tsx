import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { auth } from "@/config/firebase";
import { useAuth } from "@/contexts/authContext";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import React from "react";
import { StyleSheet, Text } from "react-native";

const profile = () => {
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
  };
  return (
    <ScreenWrapper>
      <Text>profile</Text>
      <Button onPress={() => handleLogout()}>
        <Typo>Logout</Typo>
      </Button>
    </ScreenWrapper>
  );
};

export default profile;

const styles = StyleSheet.create({});
