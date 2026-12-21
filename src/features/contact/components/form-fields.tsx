import type { ReactNode } from "react";
import type { FieldName } from "../form-state";
import { textLimits } from "../fields";
import { contactCopy } from "../copy";

export const fieldLabels = {
  name: "Nome",
  email: "E-mail",
  projectType: "Tipo de projeto",
  location: "Localização do projeto",
  startTime: "Prazo previsto",
  message: "Mensagem",
} satisfies Record<FieldName, string>;

export function fieldId(name: FieldName) {
  return "contato-" + name;
}

const inputClass =
  "min-h-12 w-full rounded-sm border-default border-solid border-border-strong bg-surface-raised px-3 py-2 text-body-md text-text-primary placeholder:text-text-secondary focus-visible:focus-ring aria-invalid:border-status-danger";

function errorId(name: FieldName) {
  return fieldId(name) + "-erro";
}

function FieldError({ name, error }: { name: FieldName; error: "invalid" | "too-long" }) {
  const max = name in textLimits ? textLimits[name as keyof typeof textLimits] : undefined;
  const message =
    max && (error === "too-long" || name === "message")
      ? contactCopy.validation.max(max)
      : name === "message"
        ? undefined
        : contactCopy.validation[name];
  return (
    <p id={errorId(name)} className="text-status-danger">
      {message}
    </p>
  );
}

function LabelText({ name, required }: { name: FieldName; required: boolean }) {
  return (
    <>
      <strong>{fieldLabels[name]}</strong>{" "}
      <span className="text-text-secondary">({required ? "obrigatório" : "opcional"})</span>
    </>
  );
}

type TextFieldProps = {
  name: "name" | "email" | "location" | "message";
  value?: string | undefined;
  error?: "invalid" | "too-long" | undefined;
  focus: boolean;
  maxLength: number;
  help?: string;
  placeholder?: string;
};

export function TextField({
  name,
  value,
  error,
  focus,
  maxLength,
  help,
  placeholder,
}: TextFieldProps) {
  const id = fieldId(name);
  const helpId = id + "-ajuda";
  const description = [help && helpId, error && errorId(name)].filter(Boolean).join(" ");
  const required = name !== "message";
  const field = {
    id,
    name,
    className: inputClass,
    defaultValue: value,
    maxLength,
    placeholder,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": description || undefined,
    // Restaura o foco no resultado da Server Action mesmo sem hidratação.
    autoFocus: focus,
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id}>
        <LabelText name={name} required={required} />
      </label>
      {name === "message" ? (
        <textarea {...field} rows={4} />
      ) : (
        <input
          {...field}
          type={name === "email" ? "email" : "text"}
          autoComplete={name === "location" ? undefined : name}
        />
      )}
      {help && (
        <p id={helpId} className="text-text-secondary">
          {help}
        </p>
      )}
      {error && <FieldError name={name} error={error} />}
    </div>
  );
}

export function RadioFields({
  name,
  options,
  value,
  error,
  focus,
}: {
  name: "projectType" | "startTime";
  options: readonly { value: string; label: string }[];
  value?: string | undefined;
  error?: "invalid" | "too-long" | undefined;
  focus: boolean;
}) {
  const required = name === "projectType";
  return (
    <fieldset aria-describedby={error ? errorId(name) : undefined} className="min-w-0">
      <legend>
        <LabelText name={name} required={required} />
      </legend>
      <div className="mt-2 grid lg:grid-columns-layout lg:gap-x-4">
        {options.map((option, index) => (
          <label key={option.value} className="flex min-h-12 items-center gap-3 py-2 lg:col-span-6">
            <input
              id={index === 0 ? fieldId(name) : undefined}
              type="radio"
              autoComplete="off"
              name={name}
              value={option.value}
              defaultChecked={value === option.value}
              required={required}
              aria-describedby={error ? errorId(name) : undefined}
              className="size-5 shrink-0 accent-action-primary focus-visible:focus-ring"
              autoFocus={focus && index === 0}
            />
            {option.label}
          </label>
        ))}
      </div>
      {error && <FieldError name={name} error={error} />}
    </fieldset>
  );
}

export function FocusMessage({ id, children }: { id: string; children: ReactNode }) {
  return (
    // O navegador aplica autofocus na resposta do servidor e o cliente move o foco após a ação.
    <h3
      id={id}
      tabIndex={-1}
      autoFocus
      className="font-display text-heading-md focus-visible:focus-ring"
    >
      {children}
    </h3>
  );
}
