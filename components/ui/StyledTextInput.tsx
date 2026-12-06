import React from "react";
import {
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { useTheme } from "../../lib/theme";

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
  const theme = useTheme();

  const themedIcon =
    icon && React.isValidElement(icon)
      ? React.cloneElement(icon as React.ReactElement<{ color?: string; size?: number }>, {
          color: theme.textPrimary,
          size: 20,
        })
      : icon;

  const borderColor = error ? "border-red-500" : "border-neutral-border";

  return (
    <View
      className={`flex-row items-center bg-neutral-input rounded-xl w-full px-4 h-14 border ${borderColor}`}
    >
      {themedIcon && <View className="mr-3 opacity-30">{themedIcon}</View>}
      <TextInput
        accessibilityLabel={props.placeholder}
        placeholderTextColor={theme.textMuted}
        className={`flex-1 text-neutral-textPrimary font-bold text-center h-full ${className}`}
        {...props}
      />

      {themedIcon && <View className="w-5 h-5 ml-3 opacity-0" />}
    </View>
  );
};

export default StyledTextInput;
