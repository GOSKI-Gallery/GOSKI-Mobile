import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal from "react-native-modal";
import { useTheme } from "../../lib/theme";
import { useAlertStore, AlertButton } from "../../states/useAlertStore";

export default function CustomAlert() {
  const theme = useTheme();
  const { visible, title, message, buttons, hideAlert } = useAlertStore();

  const handlePress = (btn: AlertButton) => {
    hideAlert();
    btn.onPress?.();
  };

  const isSingle = buttons.length <= 1;

  return (
    <Modal
      isVisible={visible}
      onBackdropPress={hideAlert}
      backdropOpacity={0.3}
      animationIn="fadeInUp"
      animationOut="fadeOutDown"
      animationInTiming={200}
      animationOutTiming={200}
      useNativeDriver
    >
      <View className="rounded-2xl p-6 mx-4 border border-neutral-border bg-neutral-card">
        <Text className="text-lg font-bold text-center mb-2 text-neutral-textPrimary">
          {title}
        </Text>

        <Text className="text-sm text-center mb-6 leading-5 text-neutral-textMuted">
          {message}
        </Text>

        <View className={`flex-row ${isSingle ? "" : "justify-between"}`}>
          {buttons.map((btn, index) => {
            const isDestructive = btn.style === "destructive";
            const isCancel = btn.style === "cancel";

            const bgClass = isDestructive
              ? "bg-red-600"
              : isCancel
                ? "bg-zinc-200 dark:bg-zinc-800"
                : "bg-accent";

            const textClass = isDestructive
              ? "text-white"
              : isCancel
                ? "text-neutral-textPrimary"
                : "text-accent-on";

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={btn.text}
                className={`flex-1 py-3 rounded-xl items-center mx-1 ${bgClass}`}
                onPress={() => handlePress(btn)}
              >
                <Text className={`font-bold text-base ${textClass}`}>
                  {btn.text}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </Modal>
  );
}
