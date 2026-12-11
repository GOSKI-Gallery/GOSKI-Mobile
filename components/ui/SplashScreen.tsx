import React from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { useTheme } from "../../lib/theme";
import { LogoSvg } from "./Icons";

interface SplashScreenProps {
  loading?: boolean;
}

export default function SplashScreen({ loading = false }: SplashScreenProps) {
  const theme = useTheme();

  return (
    <View className="flex-1 items-center justify-center bg-neutral-body">
      <LogoSvg color={theme.textPrimary} size={48} />

      <Text className="text-3xl text-neutral-textPrimary mb-8">
        GOSKI
      </Text>

      {loading && (
        <ActivityIndicator size="large" color={theme.textMuted} />
      )}
    </View>
  );
}
