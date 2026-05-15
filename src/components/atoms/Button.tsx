import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export const Button = ({ children, ...rest }: Props) => {
  return (
    <button
      {...rest}
      style={{
        padding: '8px 14px',
        borderRadius: 6,
        border: '1px solid #888',
        background: '#fff',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
};
