import { headers } from "next/headers";
import { simulateDelivery } from "./demo-transport";
import { clientKey, createRequestLimiter, waitedLongEnough } from "./protection";
import { validateSubmission } from "./validation";
import { exampleValues } from "./fields";
import type { FieldErrors, FieldName, FormState } from "./form-state";

const allowRequest = createRequestLimiter();

export async function submitContact(
  openedAt: number,
  data: FormData,
  previous: FormState = { status: "initial" },
): Promise<FormState> {
  const intent = data.get("intent");
  if (intent === "reset" && previous.status === "success") return { status: "reset" };
  const now = Date.now();
  const requestHeaders = await headers();
  const key = clientKey(process.env.VERCEL === "1", requestHeaders.get("x-vercel-forwarded-for"));
  const allowed = allowRequest(key, now);
  const result = validateSubmission(data);
  if (!allowed) return { status: "failed", values: result.values, reason: "rate-limit" };

  const trap = data.get("website");
  if (trap !== null && trap !== "") {
    return { status: "failed", values: result.values, reason: "unavailable" };
  }
  if (intent === "example") {
    const errors: FieldErrors = {};
    for (const name of Object.keys(exampleValues) as FieldName[]) {
      if (!result.values[name].trim()) {
        result.values[name] = exampleValues[name];
      } else if (!result.ok && "errors" in previous && previous.errors?.[name]) {
        const error = result.errors[name];
        if (error) errors[name] = error;
      }
    }
    return {
      status: "example",
      values: result.values,
      ...(Object.keys(errors).length > 0 && { errors }),
    };
  }
  if (!result.ok) return { status: "invalid", values: result.values, errors: result.errors };
  if (!waitedLongEnough(openedAt, now)) {
    return { status: "failed", values: result.values, reason: "slow-down" };
  }
  const receipt = await simulateDelivery(result.submission);
  return receipt.ok
    ? { status: "success" }
    : { status: "failed", values: result.values, reason: "unavailable" };
}
