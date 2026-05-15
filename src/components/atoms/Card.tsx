import type { ReactNode } from 'react';

type Props = {
  isShowing?: boolean;
  children: ReactNode;
};

export const Card = ({ isShowing, children }: Props) => {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 16,
        margin: '12px 0',
        opacity: isShowing ? 1 : 0,
        transform: isShowing ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 300ms, transform 300ms',
      }}
    >
      {children}
    </div>
  );
};
