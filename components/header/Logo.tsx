import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../lib/theme";
import { LogoSvg } from "../ui/Icons";

export default function Logo() {
  const router = useRouter();
  const theme = useTheme();
  return (
    <TouchableOpacity
      onPress={() => router.navigate("/(main)")}
      accessibilityRole="button"
      accessibilityLabel="GOSKI — início"
    >
      <View className="flex flex-row justify-between items-center min-w-screen">
        <LogoSvg color={theme.textPrimary} size={48} />
        <Text className="font-bold text-3xl text-neutral-textPrimary">GOSKI</Text>
      </View>
    </TouchableOpacity>
  );
}
