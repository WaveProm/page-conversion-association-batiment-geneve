import { useId } from "react";
import type { dictionary_key } from "@/lib/form_contract/dictionary";
import { trade_field } from "@/lib/lead_forms/lead_forms";
import { cn } from "@/lib/utils";

type field_key = dictionary_key | typeof trade_field;

type input_key = Exclude<field_key, "freetext">;

type input_attributes = {
  type: "email" | "tel" | "text";
  autoComplete: string;
  inputMode?: "email" | "tel";
  autoCapitalize?: "words" | "characters";
};

const attributes: Record<input_key, input_attributes> = {
  "given-name": {
    type: "text",
    autoComplete: "given-name",
    autoCapitalize: "words",
  },
  "family-name": {
    type: "text",
    autoComplete: "family-name",
    autoCapitalize: "words",
  },
  email: { type: "email", autoComplete: "email", inputMode: "email" },
  tel: { type: "tel", autoComplete: "tel", inputMode: "tel" },
  organization: {
    type: "text",
    autoComplete: "organization",
    autoCapitalize: "words",
  },
  [trade_field]: {
    type: "text",
    autoComplete: "organization-title",
  },
  "postal-code": {
    type: "text",
    autoComplete: "postal-code",
    autoCapitalize: "characters",
  },
  "address-level2": {
    type: "text",
    autoComplete: "address-level2",
    autoCapitalize: "words",
  },
};

const freetext_rows = 4;

type field_props = {
  name: field_key;
  label: string;
  required?: boolean;
  className?: string;
};

export const Field = ({ name, label, required, className }: field_props) => {
  const id = useId();
  return (
    <label htmlFor={id} className={cn("block min-w-0", className)}>
      <span className="sr-only">{label}</span>
      <span className="flex min-h-11 items-center rounded-control border border-line-low border-t-line bg-card bg-(image:--card-sheen) px-3 text-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
        {name === "freetext" ? (
          <textarea
            id={id}
            name={name}
            placeholder={label}
            required={required}
            rows={freetext_rows}
            className="w-full min-w-0 resize-none bg-transparent py-2.5 text-base font-light outline-none placeholder:text-muted"
          />
        ) : (
          <input
            id={id}
            name={name}
            placeholder={label}
            required={required}
            spellCheck={false}
            className="w-full min-w-0 bg-transparent text-base font-light tabular-nums outline-none placeholder:text-muted"
            {...attributes[name]}
          />
        )}
      </span>
    </label>
  );
};
