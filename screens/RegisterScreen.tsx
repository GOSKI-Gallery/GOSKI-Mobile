import React from "react";
import { Text, View } from "react-native";
import AuthHeader from "../components/auth/AuthHeader";
import RegisterForm from "../components/auth/RegisterForm";
import GradientText from "../components/ui/GradientText";
import ScreenWrapper from "../components/ui/ScreenWrapper";

export default function RegisterScreen() {
  return (
    <ScreenWrapper>
      <View className="flex flex-col items-center w-full pt-10 pb-6">
        <AuthHeader toGo="/(auth)">Faça seu login.</AuthHeader>

        <View className="flex flex-col justify-center items-start px-6 pt-16 w-full">
          <View className="flex flex-col justify-center items-start pb-6">
            <Text className="font-bold text-4xl text-start text-zinc-100 dark:text-zinc-100">
              Crie sua conta e se
            </Text>
            <GradientText className="text-4xl font-bold">expresse.</GradientText>
          </View>

          <View className="flex flex-col justify-center items-start w-full">
            <Text className="font-bold text-2xl mb-4 text-zinc-100 dark:text-zinc-100">
              Crie sua conta.
            </Text>
            <RegisterForm />
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
}
