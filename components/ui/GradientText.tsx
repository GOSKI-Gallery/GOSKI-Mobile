import React, { ReactNode } from "react";
import { Text } from "react-native";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
}

/**
 * Destaque de texto nas telas de auth.
 *
 * Antes era um gradiente `#FF0000 → #AF054D → #1B0EDB` (vermelho, magenta e
 * azul) herdado do admin do Web — cores fora da marca. O DESIGN_SYSTEM §1
 * define a cor gancho `#6B2FA0` e proíbe introduzir violeta/lavender na UI.
 *
 * Agora o destaque usa o token `--accent-text`: `#6B2FA0` no tema claro e
 * `#B08BD9` no escuro (o tom claro da mesma matiz, porque `#6B2FA0` sobre o
 * fundo escuro daria apenas 2.4:1).
 *
 * O nome do componente foi mantido para não quebrar os imports; se preferir,
 * pode ser renomeado para `AccentText` em uma refatoração futura.
 */
const GradientText = ({ children, className = "" }: GradientTextProps) => {
  return (
    <Text className={`text-accent-text ${className}`} accessibilityRole="header">
      {children}
    </Text>
  );
};

export default GradientText;
