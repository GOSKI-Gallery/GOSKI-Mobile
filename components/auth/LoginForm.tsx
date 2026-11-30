import { useRouter } from "expo-router";
import React, { useState } from "react";
import { View, Text } from "react-native";
import { supabase } from "../../lib/supabase";
import { useAuthStore } from "../../states/useAuthStore";
import { useAlertStore } from "../../states/useAlertStore";
import PrimaryButton from "../ui/PrimaryButton";
import StyledTextInput from "../ui/StyledTextInput";
import { EmailIcon, LockIcon } from "../ui/Icons";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const setAuth = useAuthStore((state) => state.setAuth);

  async function signInWithEmail() {
    setEmailError("");
    setPasswordError("");

    if (!email.trim()) {
      setEmailError("E-mail é obrigatório");
      return;
    }
    if (!password.trim()) {
      setPasswordError("Senha é obrigatória");
      return;
    }

    setLoading(true);
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password.trim(),
    });

    if (authError) {
      setPasswordError("E-mail ou senha inválidos");
      useAlertStore.getState().showAlert({ title: 'Erro', message: authError.message });
      setLoading(false);
      return;
    }

    if (authData.session && authData.user) {
      let { data: userData } = await supabase
        .from("users")
        .select("*")
        .eq("id", authData.user.id)
        .maybeSingle();

      if (!userData) {
        const now = new Date().toISOString();
        const { data: newUser, error: insertError } = await supabase
          .from("users")
          .insert({
            id: authData.user.id,
            username: authData.user.user_metadata?.username || authData.user.email?.split('@')[0] || 'user',
            email: authData.user.email,
            created_at: now,
            updated_at: now,
          })
          .select()
          .single();

        if (insertError) {
          console.warn('[Login] Profile insert error (RLS?):', insertError.message);
          userData = {
            id: authData.user.id,
            username: authData.user.user_metadata?.username || authData.user.email?.split('@')[0] || 'user',
            email: authData.user.email,
            profile_photo_url: null,
          };
        } else {
          userData = newUser;
        }
      }

      setAuth(
        {
          id: userData.id,
          email: userData.email,
          username: userData.username,
          profile_photo_url: userData.profile_photo_url,
        },
        authData.session.access_token
      );
      router.replace("/(main)");
    } else {
      useAlertStore.getState().showAlert({
        title: "Erro de Login",
        message: "Não foi possível obter os dados do usuário."
      });
    }
    setLoading(false);
  }

  return (
    <View className="pt-4 gap-3 w-full items-center px-4">
      <View className="w-full">
        <Text className="text-xs font-bold uppercase tracking-tighter text-zinc-500 dark:text-zinc-400 mb-1">
          E-mail
        </Text>
        <StyledTextInput
          icon={<EmailIcon />}
          placeholder="Seu e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={emailError ? emailError : undefined}
        />
        {emailError && (
          <Text className="text-[10px] font-bold text-red-500 mt-1 mb-3">{emailError}</Text>
        )}
      </View>

      <View className="w-full">
        <Text className="text-xs font-bold uppercase tracking-tighter text-zinc-500 dark:text-zinc-400 mb-1">
          Senha
        </Text>
        <StyledTextInput
          icon={<LockIcon />}
          placeholder="Sua senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={passwordError ? passwordError : undefined}
        />
        {passwordError && (
          <Text className="text-[10px] font-bold text-red-500 mt-1 mb-3">{passwordError}</Text>
        )}
      </View>

      <PrimaryButton
        title="Entrar"
        onPress={signInWithEmail}
        loading={loading}
        className="mt-4 w-full"
      />
    </View>
  );
}
