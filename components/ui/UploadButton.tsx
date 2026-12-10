import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import { useTheme } from "../../lib/theme";

interface UploadButtonProps extends TouchableOpacityProps {
  imageUri?: string | null;
  label?: string;
}

const UploadButton: React.FC<UploadButtonProps> = ({
  imageUri,
  label = "Escolher foto",
  className = "",
  ...props
}) => {
  const theme = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
      className={`w-full aspect-square bg-zinc-100 dark:bg-zinc-900 rounded-xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 items-center justify-center overflow-hidden ${className}`}
      {...props}
    >
      {imageUri ? (
        <Image source={{ uri: imageUri }} className="w-full h-full" />
      ) : (
        <View className="items-center">
          <MaterialCommunityIcons
            name="image-plus"
            size={48}
            color={theme.textMuted}
          />
          <Text className="text-neutral-textMuted mt-2 font-medium">{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default UploadButton;
