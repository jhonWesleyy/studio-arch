import { z } from "zod";
import { projectTypes, startTimes, textLimits } from "./fields";
import type { FieldErrors, FieldName, FieldValues } from "./form-state";

const schema = z.object({
  name: z.string().trim().min(1).max(textLimits.name),
  email: z.string().trim().max(textLimits.email).pipe(z.email()),
  projectType: z.enum(projectTypes.map(({ value }) => value)),
  location: z.string().trim().min(1).max(textLimits.location),
  startTime: z
    .union([z.literal(""), z.enum(startTimes.map(({ value }) => value))])
    .transform((value) => value || undefined),
  message: z.string().trim().max(textLimits.message),
});
export type ContactSubmission = z.output<typeof schema>;

function readText(data: FormData, key: FieldName, length: number): string {
  const value = data.get(key);
  return typeof value === "string" ? value.slice(0, length) : "";
}

export function validateSubmission(data: FormData) {
  const values: FieldValues = {
    name: readText(data, "name", textLimits.name + 1),
    email: readText(data, "email", textLimits.email + 1),
    projectType: readText(data, "projectType", 40),
    location: readText(data, "location", textLimits.location + 1),
    startTime: readText(data, "startTime", 40),
    message: readText(data, "message", textLimits.message + 1),
  };
  const result = schema.safeParse(values);
  if (result.success) return { ok: true as const, values, submission: result.data };

  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && Object.hasOwn(values, field)) {
      errors[field as FieldName] = issue.code === "too_big" ? "too-long" : "invalid";
    }
  }
  return { ok: false as const, values, errors };
}
