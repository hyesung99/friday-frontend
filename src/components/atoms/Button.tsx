import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'default' | 'success';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

const buttonStyleByVariant: Record<ButtonVariant, { background: string; borderColor: string; color: string }> = {
  default: {
    background: '#fff',
    borderColor: '#888',
    color: '#111',
  },
  success: {
    background: '#e8f7ee',
    borderColor: '#46a36f',
    color: '#1f6b43',
  },
};

export const Button = ({ children, disabled, variant = 'default', ...rest }: Props) => {
  const variantStyle = buttonStyleByVariant[variant];

  return (
    <button
      disabled={disabled}
      {...rest}
      style={{
        padding: '8px 14px',
        borderRadius: 6,
        border: `1px solid ${variantStyle.borderColor}`,
        background: variantStyle.background,
        color: variantStyle.color,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
};
