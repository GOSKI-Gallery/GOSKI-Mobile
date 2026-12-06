import {
  View,
  Text,
  ActivityIndicator,
  Image,
  TouchableOpacity,
} from "react-native";
import React, { useCallback, useState } from "react";
import { useProfileStore } from "../../states/useProfileStore";
import { useTheme } from "../../lib/theme";
import UserPosts from "./UserPosts";
import { useFocusEffect } from "expo-router";
import { useFollowStore } from "../../states/useFollowStore";
import { useAuthStore } from "../../states/useAuthStore";
import EditProfileModal from "./EditProfileModal";
import { UserIcon } from "../ui/Icons";

export default function Profile({
  userId,
  isOwnProfile,
}: {
  userId: string;
  isOwnProfile: boolean;
}) {
  const {
    profileUser,
    userPosts,
    followersCount,
    followingCount,
    isLoading,
    fetchProfileData,
    clearProfile,
  } = useProfileStore();
  const { following, toggleFollow } = useFollowStore();
  const currentUserId = useAuthStore((state) => state.user?.id);
  const theme = useTheme();
  const isFollowing = following[userId] || false;
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (userId) {
        fetchProfileData(userId);
      }

      return () => {
        clearProfile();
      };
    }, [userId, fetchProfileData, clearProfile]),
  );

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchProfileData(userId);
    setRefreshing(false);
  }, [userId, fetchProfileData]);

  if (isLoading && !refreshing && !profileUser) {
    return (
      <View className="flex-1 items-center justify-center bg-neutral-body">
        <ActivityIndicator testID="loading-indicator" size="large" color={theme.textMuted} />
      </View>
    );
  }

  const handleFollowToggle = () => {
    toggleFollow(userId, currentUserId);
  };

  const ProfileHeader = () => (
    <View className='flex justify-center bg-neutral-card'>
      <View className="px-4">
        <View className="flex-col items-center gap-4 mb-6">
          <View className="w-32 h-32 rounded-full p-1 bg-zinc-200 dark:bg-zinc-700">
            <View className="w-full h-full rounded-full border-2 border-white dark:border-zinc-900 overflow-hidden bg-zinc-100 dark:bg-zinc-800 items-center justify-center">
              {profileUser?.profile_photo_url ? (
                <Image
                  source={{ uri: profileUser.profile_photo_url }}
                  className="w-full h-full"
                />
              ) : (
                <UserIcon color={theme.textMuted} size={48} />
              )}
            </View>
          </View>

          <View className="flex-1 flex-col items-center">
            <View className="flex-col items-center gap-4 mb-6">
              <Text className="text-2xl font-light text-neutral-textPrimary">
                {profileUser?.username}
              </Text>
              <View className="flex-row gap-2">
                {isOwnProfile ? (
                  <TouchableOpacity
                    onPress={() => setIsEditModalOpen(true)}
                    accessibilityRole="button"
                    accessibilityLabel="Editar perfil"
                    className="px-6 py-2 min-h-11 justify-center bg-accent rounded-lg active:bg-accent-active"
                  >
                    <Text className="text-sm font-bold text-accent-on">
                      Editar perfil
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    onPress={handleFollowToggle}
                    accessibilityRole="button"
                    accessibilityLabel={isFollowing ? "Deixar de seguir" : "Seguir"}
                    className="px-6 py-2 min-h-11 justify-center bg-accent rounded-lg active:bg-accent-active"
                  >
                    <Text className="text-sm font-bold text-accent-on">
                      {isFollowing ? "Seguindo" : "Seguir"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <View className="flex-row gap-8 mb-6">
              <View className="items-center gap-1">
                <Text className="font-bold text-neutral-textPrimary">
                  {userPosts.length}
                </Text>
                <Text className="text-neutral-textMuted text-sm">publicações</Text>
              </View>
              <View className="items-center gap-1">
                <Text className="font-bold text-neutral-textPrimary">
                  {followersCount}
                </Text>
                <Text className="text-neutral-textMuted text-sm">seguidores</Text>
              </View>
              <View className="items-center gap-1">
                <Text className="font-bold text-neutral-textPrimary">
                  {followingCount}
                </Text>
                <Text className="text-neutral-textMuted text-sm">seguindo</Text>
              </View>
            </View>
          </View>
        </View>

        <View className="border-t border-neutral-border">
          <View className="flex-row justify-center">
            <View className="flex-row items-center gap-2 py-4 border-t-2 border-zinc-900 dark:border-white -mt-px w-1/3 justify-center">
              <Text className="text-xs font-black uppercase tracking-widest text-neutral-textPrimary">
                Publicações
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View className="flex-1">
      <UserPosts
        posts={userPosts}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        ListHeaderComponent={<ProfileHeader />}
      />
      <EditProfileModal
        visible={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />
    </View>
  );
}
