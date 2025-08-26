import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import Input from "@/components/Input";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { supabase } from "@/config/supabaseClient";
import { colors, spacingX, spacingY } from "@/constants/theme";
// import { useAuth } from "@/contexts/authContext";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import * as Icons from "phosphor-react-native";
import React, { useRef, useState } from "react";
import { Alert, Pressable, StyleSheet, View } from "react-native";

export default function Register() {
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const nameRef = useRef("");
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const router = useRouter();
  // const { register: registerUser } = useAuth();

  // const handleSubmit = async () => {
  //   if (!emailRef.current || !passwordRef.current || !nameRef.current) {
  //     Alert.alert("Sign up", "Please fill all the fields");
  //     return;
  //   }
  //   setIsLoading(true);
  //   const res = await registerUser(
  //     emailRef.current,
  //     passwordRef.current,
  //     nameRef.current
  //   );
  //   setIsLoading(false);
  //   console.log("register result", res);
  //   if (!res.success) {
  //     Alert.alert("Sign up", res.msg);
  //   }
  // };

  async function signUpWithEmail() {
    setIsLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          display_name: username,
        },
      },
    });
    if (session) {
      router.push("/(tabs)/dashboard");
    }
    if (error) Alert.alert(error.message);
    if (!session)
      Alert.alert("Please check your inbox for email verification!");
    setIsLoading(false);
  }

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <BackButton iconSize={28} />

        <View style={{ gap: 5, marginTop: spacingY._20 }}>
          <Typo size={30} fontWeight={"800"}>
            Let's
          </Typo>
          <Typo size={30} fontWeight={"800"}>
            Get Started
          </Typo>
        </View>

        <View style={styles.form}>
          <Typo size={16} style={{ color: colors.grayDark }}>
            Create an account to track all your work
          </Typo>
          <Input
            placeholder="Enter your name"
            value={username}
            onChangeText={(value) => setUsername(value)}
            icons={
              <Icons.UserIcon
                size={verticalScale(26)}
                color={colors.primary}
                weight="fill"
              />
            }
          />
          <Input
            placeholder="Enter your email"
            value={email}
            onChangeText={(text) => setEmail(text)}
            icons={
              <Icons.AtIcon
                size={verticalScale(26)}
                color={colors.primary}
                weight="fill"
              />
            }
          />
          <Input
            placeholder="Enter your password"
            secureTextEntry
            value={password}
            onChangeText={(text) => setPassword(text)}
            icons={
              <Icons.LockIcon
                size={verticalScale(26)}
                color={colors.primary}
                weight="fill"
              />
            }
          />

          <Button loading={isLoading} onPress={signUpWithEmail}>
            <Typo fontWeight={"700"} style={{ color: colors.white }} size={21}>
              Sign up
            </Typo>
          </Button>
        </View>

        <View style={styles.footer}>
          <Typo size={15}>Already have an account?</Typo>
          <Pressable onPress={() => router.navigate("/(auth)/login")}>
            <Typo
              size={15}
              fontWeight={"700"}
              style={{ color: colors.primary }}
            >
              Login
            </Typo>
          </Pressable>
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacingY._30,
    paddingHorizontal: spacingX._20,
  },
  welcomeText: {
    fontSize: verticalScale(20),
    fontWeight: "bold",
    color: colors.white,
  },
  form: {
    gap: spacingY._20,
  },
  forgotPassword: {
    textAlign: "right",
    fontWeight: "500",
    color: colors.white,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  footerText: {
    textAlign: "center",
    color: colors.white,
    fontSize: verticalScale(15),
  },
});
