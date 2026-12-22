export type FieldValues = {
  name: string;
  email: string;
  projectType: string;
  location: string;
  startTime: string;
  message: string;
};

export type FieldName = keyof FieldValues;
export type FieldErrors = Partial<Record<FieldName, "invalid" | "too-long">>;

type EditableForm = { values: FieldValues; formKey?: string };

export type FormState =
  | { status: "initial" | "reset" }
  | ({ status: "example"; errors?: FieldErrors } & EditableForm)
  | ({ status: "invalid"; errors: FieldErrors } & EditableForm)
  | ({ status: "failed"; reason: "slow-down" | "rate-limit" | "unavailable" } & EditableForm)
  | { status: "success" };

export type ContactAction = (state: FormState, data: FormData) => Promise<FormState>;
