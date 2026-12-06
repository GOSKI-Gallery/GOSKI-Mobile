import React from "react";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { useTheme, useThemeShadow } from "../../lib/theme";

export type PrimaryButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "ghost"
  | "outline";

export type PrimaryButtonSize = "sm" | "md" | "lg";

interface PrimaryButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
  variant?: PrimaryButtonVariant;
  size?: PrimaryButtonSize;
}

/**
 * Espelha `resources/views/components/ui/button.blade.php` do Web.
 *
 * - `primary` usa o accent da marca (#6B2FA0) com texto branco e a sombra do
 *   token `--shadow-button` (halo claro no dark — sombra preta sobre
 *   #09090b é invisível).
 * - o texto do botão primário é sempre `--text-on-accent` (#ffffff): o
 *   escuro #09090b sobre #6B2FA0 daria apenas 2.4:1, reprovando no AA.
 * - no mobile não existe hover: o feedback de estado é `active:` (press).
 *
 * A cor do texto vai no **`<Text>`**, não só no container: o React Native
 * (e o react-native-web) não herda `color` de um `View` para o `Text`
 * filho — sem isso o rótulo sai preto sobre o fundo accent.
 */
const CONTAINER_VARIANTS: Record<PrimaryButtonVariant, string> = {
  primary:
    "bg-accent border border-accent active:bg-accent-active active:border-accent-active",
  secondary:
    "bg-zinc-100 dark:bg-zinc-900 border border-transparent active:bg-zinc-200 dark:active:bg-zinc-800",
  danger:
    "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-900 active:bg-red-100 dark:active:bg-red-900",
  ghost:
    "bg-transparent border border-transparent active:bg-zinc-100 dark:active:bg-zinc-800",
  outline:
    "bg-transparent border border-zinc-200 dark:border-zinc-500 active:bg-zinc-50 dark:active:bg-zinc-800",
};

const TEXT_VARIANTS: Record<PrimaryButtonVariant, string> = {
  primary: "text-accent-on",
  secondary: "text-neutral-textPrimary",
  danger: "text-red-600 dark:text-red-300",
  ghost: "text-neutral-textSecondary",
  outline: "text-neutral-textPrimary",
};

const SIZES: Record<PrimaryButtonSize, string> = {
  sm: "min-h-11 px-4",
  md: "min-h-12 px-5",
  lg: "min-h-14 px-8",
};

const TEXT_SIZES: Record<PrimaryButtonSize, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  loading = false,
  variant = "primary",
  size = "md",
  disabled,
  className = "",
  ...props
}) => {
  const theme = useTheme();
  const shadow = useThemeShadow();

  const isPrimary = variant === "primary";
  const isButtonDisabled = disabled || loading;

  const indicatorColor = isPrimary ? theme.textOnAccent : theme.textPrimary;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!isButtonDisabled, busy: loading }}
      className={`rounded-xl flex items-center justify-center mt-2 transition-transform active:scale-[0.96] ${SIZES[size]} ${CONTAINER_VARIANTS[variant]} ${
        isButtonDisabled ? "opacity-50" : ""
      } ${className}`}
      style={isPrimary && !isButtonDisabled ? shadow : undefined}
      disabled={isButtonDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={indicatorColor} />
      ) : (
        <Text
          className={`font-bold text-center ${TEXT_SIZES[size]} ${TEXT_VARIANTS[variant]}`}
          numberOfLines={1}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default PrimaryButton;
