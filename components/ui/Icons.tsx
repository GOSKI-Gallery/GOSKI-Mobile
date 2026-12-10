import React from "react";
import { Path, Svg } from "react-native-svg";
import { useTheme } from "../../lib/theme";

interface IconProps {
  color?: string;
  size?: number;
}

/**
 * Ícones em SVG.
 *
 * A cor padrão vem do tema ativo (`--text-primary`), então um ícone usado sem
 * `color` explícito acompanha a troca de tema. Passar `color` sobrescreve.
 */
export function BellIcon({ color, size = 32 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"
        fill={color ?? theme.textPrimary}
      />
    </Svg>
  );
}

export function AddIcon({ color, size = 32 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"
        fill={color ?? theme.textPrimary}
      />
    </Svg>
  );
}

export function LikeIcon({ color, size = 24, filled = false }: IconProps & { filled?: boolean }) {
  const theme = useTheme();
  const resolved = color ?? theme.textPrimary;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? resolved : "none"}>
      <Path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        stroke={filled ? "none" : resolved}
        fill={filled ? resolved : "none"}
        strokeWidth={2}
      />
    </Svg>
  );
}

export function DeleteIcon({ color, size = 24 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM8 9h8v10H8V9zm7.5-5l-1-1h-5l-1 1H5v2h14V4h-3.5z"
        fill={color ?? theme.textMuted}
      />
    </Svg>
  );
}

export function EmailIcon({ color, size = 24 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
        fill={color ?? theme.textPrimary}
      />
    </Svg>
  );
}

export function LockIcon({ color, size = 24 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"
        fill={color ?? theme.textPrimary}
      />
    </Svg>
  );
}

export function ExitIcon({ color = "#dc2626", size = 20 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"
        fill={color}
      />
    </Svg>
  );
}

export function UserIcon({ color, size = 24 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
        fill={color ?? theme.textMuted}
      />
    </Svg>
  );
}

export function CommentIcon({ color, size = 24 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"
        fill={color ?? theme.textPrimary}
      />
    </Svg>
  );
}

export function SendIcon({ color, size = 24 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M2 21l21-9L2 3v7l15 2-15 2v7z"
        fill={color ?? theme.textPrimary}
      />
    </Svg>
  );
}

export function PinIcon({ color, size = 16 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"
        fill={color ?? theme.textPrimary}
      />
    </Svg>
  );
}

export function LogoSvg({ color, size = 48 }: IconProps) {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Path d="M 32 7 C 17.348 7 10 18.056922 10 31.669922 C 10 37.045922 14.980469 43.231469 14.980469 45.105469 C 14.980469 46.508785 12.18794 47.707398 10.785156 48.220703 C 10.782973 48.221502 10.77952 48.221861 10.777344 48.222656 L 5 50 L 5.4433594 52.658203 C 5.7643594 54.586203 7.4336719 56 9.3886719 56 L 54.611328 56 C 56.566328 56 58.234641 54.586203 58.556641 52.658203 L 59 50 L 53.636719 48.349609 L 53.619141 48.34375 C 51.405814 47.567816 50 46.63975 50 45 C 50 43.126 54 39.153 54 35 C 54 18.058 43.322234 7 32.615234 7 C 32.615234 7.0074641 32.617123 7.0140502 32.617188 7.0214844 C 32.411441 7.0145228 32.210626 7 32 7 z M 32 11 C 37.528882 11 40.250748 13.680925 41.953125 16.527344 C 43.655502 19.373763 44.013672 22.236328 44.013672 22.236328 L 44.15625 23.421875 L 45.265625 23.859375 C 45.265625 23.859375 48 24.786637 48 28 C 48 29.744236 47.031833 30.842779 45.40625 32.242188 C 43.780667 33.641596 41.548122 34.975755 40.339844 37.478516 L 40.339844 37.480469 C 39.712331 38.780544 39.608076 40.071285 39.333984 41.660156 C 39.059893 43.249027 38.733192 45.018354 38.203125 46.615234 C 37.673058 48.212115 36.942318 49.600707 35.992188 50.519531 C 35.160822 51.323461 34.193011 51.854546 32.681641 51.974609 C 32.458094 51.987193 32.234549 52 32 52 C 31.765451 52 31.541906 51.987193 31.318359 51.974609 C 29.806989 51.854545 28.839178 51.323502 28.007812 50.519531 C 27.057682 49.600707 26.326942 48.212115 25.796875 46.615234 C 25.266808 45.018354 24.940107 43.249027 24.666016 41.660156 C 24.391924 40.071285 24.287669 38.780544 23.660156 37.480469 L 23.660156 37.478516 C 22.451878 34.975802 20.219333 33.641596 18.59375 32.242188 C 16.968167 30.842779 16 29.744236 16 28 C 16 24.786637 18.734375 23.859375 18.734375 23.859375 L 19.84375 23.421875 L 19.986328 22.236328 C 19.986328 22.236328 20.344498 19.373763 22.046875 16.527344 C 23.749252 13.680925 26.471118 11 32 11 z M 28.5 19 C 26.83 19 27.477938 22.480172 23.960938 24.701172 C 23.032938 25.287172 21 25.789 21 27.5 C 21 28.774 22.087 30 24 30 C 26.715 30 30 25.089156 30 21.410156 C 30 19.836156 29.399 19 28.5 19 z M 35.5 19 C 34.601 19 34 19.836156 34 21.410156 C 34 25.089156 37.285 30 40 30 C 41.913 30 43 28.774 43 27.5 C 43 25.789 40.967062 25.287172 40.039062 24.701172 C 36.522062 22.480172 37.17 19 35.5 19 z M 32 27.5 C 31 27.5 29 30.247 29 32 C 29 32.713 29.695 33 30 33 C 31.28 33 31.36 32 32 32 C 32.64 32 32.72 33 34 33 C 34.305 33 35 32.713 35 32 C 35 30.247 33 27.5 32 27.5 z M 32 35 C 29.6 35 28 36.8 28 38 C 28 39.428 28.770172 39.269625 29.076172 41.515625 C 29.568172 45.120625 30.529 49 32 49 C 33.471 49 34.431828 45.120625 34.923828 41.515625 C 35.229828 39.269625 36 39.428 36 38 C 36 36.8 34.4 35 32 35 z" fill={color ?? theme.textPrimary} />
    </Svg>
  );
}
