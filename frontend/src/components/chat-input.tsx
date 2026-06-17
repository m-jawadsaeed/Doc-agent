import { useState } from "react";

interface Props {
  onSend: (question: string) => Promise<void>;

  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: Props) {
  const [value, setValue] = useState("");

  async function submit() {
    if (!value.trim()) {
      return;
    }

    await onSend(value);

    setValue("");
  }

  return (
    <div
      className="
      flex
      gap-2
      "
    >
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="
        flex-1
        border
        p-2
        "
      />

      <button disabled={disabled} onClick={submit}>
        Send
      </button>
    </div>
  );
}
