import { useFonts } from "expo-font";
import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import React from "react";
import { Appearance, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import "../global.css";
import { supabase } from "../lib/supabase";
import { useTheme } from "../lib/theme";
import { useAuthStore } from "../states/useAuthStore";
import { useThemeStore } from "../states/useThemeStore";
import SplashScreenComponent from "../components/ui/SplashScreen";
import CustomAlert from "../components/ui/CustomAlert";
import { registerForPushNotificationsAsync, setupNotificationHandler } from "../lib/notifications";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "KronaOne-Regular": require("../assets/fonts/KronaOne-Regular.ttf"),
  });

  const themeHydrated = useThemeStore((state) => state.hydrated);
  const hydrate = useThemeStore((state) => state.hydrate);
  const syncSystemTheme = useThemeStore((state) => state.syncSystemTheme);

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  /**
   * Hidratação do tema: lê a preferência persistida (chave `theme`) e só
   * então aplica o tema. Enquanto isso o app mostra o splash, evitando o
   * "flash" de tema errado no primeiro frame.
   */
  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  /**
   * A preferência do sistema só é seguida enquanto o usuário não escolher um
   * tema explicitamente (DESIGN_SYSTEM §5).
   */
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      syncSystemTheme(colorScheme);
    });
    return () => subscription.remove();
  }, [syncSystemTheme]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded || !themeHydrated) {
    return <SplashScreenComponent loading={loaded} />;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const { user, setAuth, clearAuth } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();
  const [authLoaded, setAuthLoaded] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      if (session) {
        setAuth(session.user, session.access_token);
      }
      setAuthLoaded(true);
    }).catch(() => {
      if (!mounted) return;
      clearAuth();
      setAuthLoaded(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setAuth(session.user, session.access_token);
      } else {
        clearAuth();
      }

      if (event === "SIGNED_OUT") {
        clearAuth();
      }

      setAuthLoaded(true);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [setAuth, clearAuth]);

  useEffect(() => {
    setupNotificationHandler();
  }, []);

  useEffect(() => {
    if (user?.id) {
      registerForPushNotificationsAsync(user.id).catch(() => {});
    }
  }, [user?.id]);

  useEffect(() => {
    if (!authLoaded) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!user && !inAuthGroup) {
      router.replace("/(auth)");
    } else if (user && inAuthGroup) {
      router.replace("/(main)");
    }
  }, [user, segments, authLoaded, router]);

  if (!authLoaded) {
    return <SplashScreenComponent loading />;
  }

  return (
    <GestureHandlerRootView className="flex-1">
      <ActionSheetProvider>
        <View className="flex-1">
          <Stack
            screenOptions={{
              headerShown: false,
              // o `Background` do React Navigation usa o tema padrão do
              // navigator (fundo claro) — o `contentStyle` garante que a
              // superfície visível siga o token do design system.
              contentStyle: {
                backgroundColor: theme.body,
                flex: 1,
              },
            }}
          >
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(main)" options={{ headerShown: false }} />
          </Stack>
          <CustomAlert />
        </View>
      </ActionSheetProvider>
    </GestureHandlerRootView>
  );
}
