import { Href, useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../lib/theme";
import { LogoSvg } from "../ui/Icons";

interface AuthHeaderProps {
  children?: string;
  toGo: Href;
}

const AuthHeader = ({ children = "", toGo }: AuthHeaderProps) => {
  const router = useRouter();
  const theme = useTheme();

  return (
    <View className="flex flex-row items-center justify-between w-full pt-5 px-5">
      <View className="flex flex-row justify-between items-center">
        <LogoSvg color={theme.textPrimary} size={48} />
        <Text className="font-bold text-3xl text-neutral-textPrimary">GOSKI</Text>
      </View>

      <TouchableOpacity
        onPress={() => router.push(toGo)}
        accessibilityRole="link"
        accessibilityLabel={children}
        hitSlop={8}
        className="py-2"
      >
        <Text className="font-bold text-xl text-neutral-textSecondary">
          {children}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AuthHeader;
