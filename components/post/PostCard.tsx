import React from "react";
import { RefreshControl, ScrollView } from "react-native";
import PostSkeleton from "../ui/PostSkeleton";
import SinglePost from "./SinglePost";
import { useTheme } from "../../lib/theme";

export default function PostCard({
  isLoading,
  refreshing,
  posts,
  onRefresh,
}: {
  isLoading: boolean;
  refreshing: boolean;
  posts: any[];
  onRefresh: () => void;
}) {
  const theme = useTheme();

  const refreshControl = (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor={theme.textMuted}
      colors={[theme.textMuted]}
    />
  );

  if (isLoading && posts.length === 0) {
    return (
      <ScrollView
        className="flex-1 w-full"
        refreshControl={refreshControl}
      >
        {[1, 2, 3].map((key) => <PostSkeleton key={key} />)}
      </ScrollView>
    );
  }

  if (posts.length === 0) {
    return (
      <ScrollView
        className="flex-1 w-full"
        refreshControl={refreshControl}
      >
        {[1, 2, 3].map((key) => <PostSkeleton key={key} />)}
      </ScrollView>
    );
  }

  return (
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={refreshControl}
      >
      {posts.map((post) => (
        <SinglePost key={post.id} post={post} />
      ))}
    </ScrollView>
  );
}
