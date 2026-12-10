
import React from "react";
import { View } from "react-native";
import ActionButtons from "./ActionButtons";
import Logo from "./Logo";
import Menu from "./menu";

/**
 * Header fixo, mas **no fluxo** (não `absolute`).
 *
 * Antes ele era absoluto e as telas compensavam com um magic number
 * (`pt-[110px]`) que quebrava sempre que a altura do header mudava. Sendo
 * irmão do conteúdo dentro do `ScreenWrapper`, o conteúdo já começa abaixo
 * dele — sem número mágico.
 */
export default function index() {
  return (
    <View className="z-50 border-b bg-neutral-header border-neutral-border">
      <View className="flex-row justify-between items-center w-full py-6 px-5 pt-12">
        <Logo />
        <View className="flex-row items-center gap-2">
          <ActionButtons />
          <Menu />
        </View>
      </View>
    </View>
  );
}
