interface Props {
  message: string;
}

export function Toast({ message }: Props) {
  return (
    <div
      className="
      fixed
      bottom-4
      right-4
      border
      rounded
      p-4
      bg-white
      "
    >
      {message}
    </div>
  );
}
