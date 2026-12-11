import React from "react";
import { View } from "react-native";

export default function ScreenWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <View className={`flex-1 bg-neutral-body ${className}`}>{children}</View>;
}
