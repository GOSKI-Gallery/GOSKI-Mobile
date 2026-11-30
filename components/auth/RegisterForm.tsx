import { useRouter } from "expo-router";
import React, { useState } from "react";
import { View, Text } from "react-native";
import { supabase } from "../../lib/supabase";
import { useAuthStore } from "../../states/useAuthStore";
import { useAlertStore } from "../../states/useAlertStore";
import PrimaryButton from "../ui/PrimaryButton";
import StyledTextInput from "../ui/StyledTextInput";
import { EmailIcon, LockIcon, UserIcon } from "../ui/Icons";

export default function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const setAuth = useAuthStore((state) => state.setAuth);

  const clearErrors = () => {
    setUsernameError("");
    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");
  };

  const handleRegister = async () => {
    clearErrors();

    if (!username.trim()) {
      setUsernameError("Username é obrigatório");
      useAlertStore.getState().showAlert({ title: "Aviso", message: "Por favor, preencha todos os campos." });
      return;
    }
    if (!email.trim()) {
      setEmailError("E-mail é obrigatório");
      useAlertStore.getState().showAlert({ title: "Aviso", message: "Por favor, preencha todos os campos." });
      return;
    }
    if (!password.trim()) {
      setPasswordError("Senha é obrigatória");
      useAlertStore.getState().showAlert({ title: "Aviso", message: "Por favor, preencha todos os campos." });
      return;
    }
    if (!confirmPassword.trim()) {
      setConfirmPasswordError("Confirme sua senha");
      useAlertStore.getState().showAlert({ title: "Aviso", message: "Por favor, preencha todos os campos." });
      return;
    }
    if (password.trim() !== confirmPassword.trim()) {
      setConfirmPasswordError("As senhas não conferem");
      useAlertStore.getState().showAlert({ title: "Aviso", message: "As senhas não conferem." });
      return;
    }

    setLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password: password.trim(),
        options: {
          data: {
            username: username.trim(),
          },
        },
      });

      if (authError) throw authError;

      if (authData.user) {
        const now = new Date().toISOString();
        const { error: profileError } = await supabase.from('users').insert({
          id: authData.user.id,
          username: username.trim(),
          email: email.trim(),
          created_at: now,
          updated_at: now,
        });

        if (profileError) {
          console.warn('[Register] Profile insert error (RLS?):', profileError.message);
        }

        if (authData.session) {
          setAuth(
            {
              id: authData.user.id,
              email: authData.user.email,
              username: username.trim(),
            },
            authData.session.access_token
          );
          router.replace("/(main)");
        } else {
          useAlertStore.getState().showAlert({ title: "Verifique seu email", message: "Enviamos um link de confirmação para seu email." });
        }
      } else {
        throw new Error("Não foi possível registrar o usuário.");
      }
    } catch (error: any) {
      useAlertStore.getState().showAlert({
        title: "Erro no registro",
        message: error.message || "Ocorreu um erro inesperado."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="pt-4 gap-3 w-full items-center px-4">
      <View className="w-full">
        <Text className="text-xs font-bold uppercase tracking-tighter text-zinc-500 dark:text-zinc-400 mb-1">
          Username
        </Text>
        <StyledTextInput
          icon={<UserIcon />}
          placeholder="Seu username"
          value={username}
          onChangeText={setUsername}
          error={usernameError ? usernameError : undefined}
        />
        {usernameError && (
          <Text className="text-[10px] font-bold text-red-500 mt-1 mb-3">{usernameError}</Text>
        )}
      </View>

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

      <View className="w-full">
        <Text className="text-xs font-bold uppercase tracking-tighter text-zinc-500 dark:text-zinc-400 mb-1">
          Confirmar senha
        </Text>
        <StyledTextInput
          icon={<LockIcon />}
          placeholder="Confirme sua senha"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          error={confirmPasswordError ? confirmPasswordError : undefined}
        />
        {confirmPasswordError && (
          <Text className="text-[10px] font-bold text-red-500 mt-1 mb-3">{confirmPasswordError}</Text>
        )}
      </View>

      <PrimaryButton
        title="Registrar"
        onPress={handleRegister}
        loading={loading}
        className="mt-4 w-full"
      />
    </View>
  );
}
