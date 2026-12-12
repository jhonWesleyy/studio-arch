import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";

import { actionBase, actionInactive, actionVariants, type ActionVariant } from "./action-styles";

export type ButtonVariant = ActionVariant;

export type ButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "type" | "className" | "disabled" | "children"
> & {
  /** Sempre declarado (design-system.md §7.1). */
  type: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  disabled?: boolean;
  /**
   * Estado de envio (§6; IM07-39): mantém o rótulo e o foco, expõe `aria-disabled` e impede nova
   * ativação. Só em árvore cliente (formulário do 07.5): a guarda é uma função de evento.
   */
  loading?: boolean;
  children: ReactNode;
};

const preventActivation = (event: MouseEvent<HTMLButtonElement>) => {
  event.preventDefault();
};

/** Executa uma ação na página (design-system.md §4.1). Server Component; sem estado próprio. */
export function Button({
  type,
  variant = "primary",
  disabled = false,
  loading = false,
  onClick,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled}
      aria-disabled={loading ? true : undefined}
      onClick={loading ? preventActivation : onClick}
      className={[actionBase, actionVariants[variant], actionInactive].join(" ")}
    >
      {children}
    </button>
  );
}
