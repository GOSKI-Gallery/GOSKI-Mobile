import { View, FlatList, Image, Dimensions, RefreshControl, StyleProp, ViewStyle } from "react-native";
import React, { useState } from "react";
import { useTheme } from "../../lib/theme";

const { width } = Dimensions.get("window");

export default function UserPosts({
  posts,
  refreshing,
  onRefresh,
  ListHeaderComponent,
  contentContainerStyle,
}: {
  posts: any[];
  refreshing: boolean;
  onRefresh: () => void;
  ListHeaderComponent?: React.ReactElement;
  contentContainerStyle?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();

  return (
    <FlatList
      data={posts}
      numColumns={3}
      renderItem={({ item }) => (
        <PostGridItem item={item} />
      )}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={ListHeaderComponent}
      contentContainerStyle={contentContainerStyle}
      className="bg-neutral-card"
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={theme.textMuted}
          colors={[theme.textMuted]}
        />
      }
    />
  );
}

function PostGridItem({ item }: { item: any }) {
  const [error, setError] = useState(false);
  return (
    <View style={{ width: width / 3, height: width / 3 }}>
      {error ? (
        <View
          style={{ flex: 1, margin: 1, borderRadius: 12 }}
          className="bg-zinc-100 dark:bg-zinc-900"
        />
      ) : (
        <View style={{ flex: 1, margin: 1, borderRadius: 12, overflow: 'hidden' }}>
          <Image
            source={{ uri: item.image_url }}
            onError={() => setError(true)}
            style={{ flex: 1 }}
            resizeMode="cover"
          />
        </View>
      )}
    </View>
  );
}
