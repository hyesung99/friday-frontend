type Props = {
  message?: string;
};

export const FieldError = ({ message }: Props) => {
  if (!message) return null;

  return <p className="apply-error">{message}</p>;
};
