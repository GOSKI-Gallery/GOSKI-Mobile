import React from "react";
import {
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { useThemeStore } from "../../states/useThemeStore";

interface styledTextInputProps extends TextInputProps {
  icon?: React.ReactNode;
  error?: string;
}

const StyledTextInput: React.FC<styledTextInputProps> = ({
  icon,
  className = "",
  error,
  ...props
}) => {
  const isDark = useThemeStore((s) => s.isDark);

  const themedIcon =
    icon && React.isValidElement(icon)
      ? React.cloneElement(icon as React.ReactElement<{ color?: string; size?: number }>, {
          color: isDark ? "#fafafa" : "#18181b",
          size: 20,
        })
      : icon;

  const borderColor = error
    ? "border-red-500"
    : isDark
      ? "border-zinc-700 dark:border-zinc-500"
      : "border-zinc-700";

  return (
    <View className={`flex-row items-center bg-zinc-950 dark:bg-zinc-950 rounded-xl w-full px-4 h-14 border ${borderColor} ${error ? "focus-within:ring-2 focus-within:ring-red-500/20" : ""}`}>
      {themedIcon && <View className="mr-3 opacity-30">{themedIcon}</View>}
      <TextInput
        placeholderTextColor="#a1a1aa"
        className={`flex-1 text-zinc-100 dark:text-zinc-100 font-bold text-center h-full ${className}`}
        {...props}
      />

      {themedIcon && <View className="w-5 h-5 ml-3 opacity-0" />}
    </View>
  );
};

export default StyledTextInput;
