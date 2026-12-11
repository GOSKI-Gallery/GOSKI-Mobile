import React from "react";
import { View } from "react-native";

export default function PostSkeleton() {
  return (
    <View className="w-full mb-8 animate-pulse gap-5 bg-neutral-card rounded-2xl p-4 border border-neutral-borderCard">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-zinc-800 dark:bg-zinc-700 rounded-full" />
          <View className="ml-3 w-32 h-4 bg-zinc-800 dark:bg-zinc-700 rounded-xl" />
        </View>
        <View className="w-16 h-8 bg-zinc-800 dark:bg-zinc-700 rounded-full" />
      </View>

      <View className="w-full aspect-square bg-zinc-800 dark:bg-zinc-700 rounded-xl" />

      <View className="mt-3 space-y-2 gap-5">
        <View className="w-3/4 h-4 bg-zinc-800 dark:bg-zinc-700 rounded" />
        <View className="w-1/2 h-4 bg-zinc-800 dark:bg-zinc-700 rounded" />
      </View>
    </View>
  );
}
