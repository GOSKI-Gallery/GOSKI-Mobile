import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../lib/theme";
import { useModalStore } from "../../states/useModalStore";
import { useNotificationStore } from "../../states/useNotificationStore";
import NotificationModal from "../notification/NotificationModal";
import { AddIcon, BellIcon } from "../ui/Icons";

export default function ActionButtons() {
  const { openCreatePostModal, setNotificationModalVisible } = useModalStore();
  const theme = useTheme();
  const unreadCount = useNotificationStore((s) => s.unreadCount);

  return (
    <>
      <View className="flex flex-row justify-between items-center gap-1">
        <TouchableOpacity
          testID="add-post-button"
          onPress={openCreatePostModal}
          accessibilityRole="button"
          accessibilityLabel="Criar publicação"
          className="w-11 h-11 items-center justify-center rounded-xl active:bg-zinc-100 dark:active:bg-zinc-800"
        >
          <View testID="add-post-icon">
            <AddIcon color={theme.textPrimary} size={28} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          testID="notification-bell-button"
          onPress={() => setNotificationModalVisible(true)}
          accessibilityRole="button"
          accessibilityLabel={
            unreadCount > 0
              ? `Notificações (${unreadCount} não lidas)`
              : "Notificações"
          }
          className="w-11 h-11 items-center justify-center rounded-xl active:bg-zinc-100 dark:active:bg-zinc-800"
        >
          <View testID="notification-bell-icon" className="relative">
            <BellIcon color={theme.textPrimary} size={28} />
            {unreadCount > 0 && (
              <View className="absolute -top-1 -right-1 bg-red-500 rounded-full min-w-[18px] h-[18px] items-center justify-center px-1">
                <Text className="text-white text-[11px] font-bold">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
      <NotificationModal />
    </>
  );
}
