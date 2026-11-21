import { useId } from "react";

export const TextField = ({
  name,
  label,
  autoComplete,
  type = "text",
  inputMode,
  wide = false,
}: {
  name: string;
  label: string;
  autoComplete: string;
  type?: "text" | "email" | "tel";
  inputMode?: "email" | "tel";
  wide?: boolean;
}) => {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={`flex min-w-0 flex-col gap-1 rounded-(--card-radius) border-t border-b border-t-(--card-line) border-b-(--card-line-low) bg-(--card-surface) px-4 pt-2.5 pb-2 focus-within:outline-2 focus-within:outline-(--card-ink) ${wide ? "sm:col-span-2" : ""}`}
    >
      <span className="text-[12px] font-medium text-(--card-muted)">
        {label}
      </span>
      <input
        id={id}
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        required
        spellCheck={false}
        className="w-full min-w-0 bg-transparent text-[17px] leading-snug outline-none"
      />
    </label>
  );
};
