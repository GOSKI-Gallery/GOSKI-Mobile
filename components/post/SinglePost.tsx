import React, { useRef, useState } from "react";
import { Animated, Image, Text, TouchableOpacity, View } from "react-native";
import { useAuthStore } from "../../states/useAuthStore";
import { useTheme } from "../../lib/theme";
import { timeAgo } from "../../lib/time";
import { useRouter } from "expo-router";
import { useLikeStore } from "../../states/useLikeStore";
import { useFollowStore } from "../../states/useFollowStore";
import { CommentIcon, LikeIcon, PinIcon, UserIcon } from "../ui/Icons";
import CommentSection from "./CommentSection";
import LocationMapModal from "./LocationMapModal";

const SinglePost = ({ post }: { post: any }) => {
  const [profileError, setProfileError] = useState(false);
  const [postImageError, setPostImageError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showLocationMap, setShowLocationMap] = useState(false);
  const commentScale = useRef(new Animated.Value(1)).current;
  const user = useAuthStore((state) => state.user);
  const theme = useTheme();
  const currentUserId = user?.id;
  const router = useRouter();

  const { likes, likeCounts, toggleLike } = useLikeStore();
  const isLiked = likes[post.id] || false;
  const likeCount = likeCounts[post.id] || 0;

  const commentCount = post.comment_count || 0;

  const { following, toggleFollow } = useFollowStore();
  const isFollowing = following[post.users.id] || false;

  const handleProfileNavigation = () => {
    if (post.users.id !== currentUserId) {
      router.push(`/(main)/(profile)/${post.users.id}`);
    }
  };

  const handleFollowToggle = () => {
    toggleFollow(post.users.id, currentUserId);
  };

  const isOwnPost = currentUserId === post.users.id;

  const handleCommentPress = () => {
    Animated.timing(commentScale, {
      toValue: 0.95,
      duration: 100,
      useNativeDriver: true,
    }).start(() => {
      setExpanded((prev) => !prev);
      Animated.timing(commentScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View className="w-full mb-8 bg-neutral-card rounded-2xl p-4 shadow-sm">
      <View className="flex-row items-center justify-between px-5 mb-3">
        <TouchableOpacity
          className="flex-row items-center"
          onPress={handleProfileNavigation}
        >
          <View className="w-10 h-10 rounded-full overflow-hidden border border-neutral-border bg-zinc-100 dark:bg-zinc-800 items-center justify-center">
            {!profileError && post.users?.profile_photo_url ? (
              <Image
                source={{ uri: post.users.profile_photo_url }}
                onError={() => setProfileError(true)}
                className="w-full h-full"
              />
            ) : (
              <UserIcon color={theme.textMuted} size={20} />
            )}
          </View>
          <View>
            <Text className="text-neutral-textPrimary font-bold ml-3 text-lg">
              {post.users?.username || "Usuário"}
            </Text>
              <Text className="text-neutral-textMuted text-xs ml-3">
              {timeAgo(post.created_at)}
            </Text>
          </View>
        </TouchableOpacity>

        {!isOwnPost && (
          <TouchableOpacity
            onPress={handleFollowToggle}
            accessibilityRole="button"
            accessibilityLabel={isFollowing ? "Deixar de seguir" : "Seguir"}
            className="px-6 py-2 min-h-11 justify-center bg-accent rounded-lg active:bg-accent-active"
          >
            <Text className="text-sm font-bold text-accent-on">
              {isFollowing ? 'Seguindo' : 'Seguir'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {postImageError ? (
        <View className="w-full aspect-square bg-zinc-800 dark:bg-zinc-700 rounded-xl" />
      ) : (
        <View className="w-full aspect-square bg-zinc-800 dark:bg-zinc-700 rounded-xl overflow-hidden">
          <Image
            source={{ uri: post.image_url }}
            onError={() => setPostImageError(true)}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
      )}

      <View className="flex-row justify-between items-center mt-3 px-2">
        <View className="mt-2">
          <Text className="text-neutral-textSecondary leading-5">
            <Text className="font-bold">{post.users?.username} </Text>
            <Text className="text-neutral-textMuted">{post.description}</Text>
          </Text>
          {post.latitude != null &&
            post.longitude != null &&
            post.location_name && (
              <TouchableOpacity
                onPress={() => setShowLocationMap(true)}
                testID="post-location"
                className="flex-row items-center gap-1.5 mt-1.5"
              >
                <PinIcon color="#2563eb" size={16} />
                <Text className="text-blue-600 dark:text-blue-400 text-sm font-semibold">
                  {post.location_name}
                </Text>
              </TouchableOpacity>
            )}
        </View>
        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={() => toggleLike(post.id, currentUserId)}
            disabled={!currentUserId}
            className="flex-row items-center gap-2 pr-3 py-2 rounded-xl active:bg-red-50 dark:active:bg-zinc-800 transition-all"
            testID="like-button"
          >
            <LikeIcon
              color={isLiked ? "#dc2626" : theme.textPrimary}
              filled={isLiked}
              size={24}
            />
            <Text
              className={`text-sm font-black text-neutral-textSecondary transition-all ${isLiked ? 'text-red-600' : ''}`}>
              {likeCount}
            </Text>
          </TouchableOpacity>
          <Animated.View style={{ transform: [{ scale: commentScale }] }}>
            <TouchableOpacity
              onPress={handleCommentPress}
              className="flex-row items-center gap-2 pr-3 py-2 rounded-xl active:bg-zinc-100 dark:active:bg-zinc-800 transition-all"
              testID="comment-button"
            >
              <CommentIcon
                color={theme.textPrimary}
                size={24}
              />
              <Text className="text-sm font-black text-neutral-textSecondary">
                {commentCount}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
        
      </View>

      <CommentSection
        expanded={expanded}
        postId={post.id}
        postUserId={post.users.id}
        onClose={() => setExpanded(false)}
      />

      <LocationMapModal
        visible={showLocationMap}
        latitude={post.latitude}
        longitude={post.longitude}
        locationName={post.location_name}
        onClose={() => setShowLocationMap(false)}
      />

    </View>
  );
};
export default SinglePost;
