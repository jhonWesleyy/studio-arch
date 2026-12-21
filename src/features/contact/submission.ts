import { headers } from "next/headers";
import { simulateDelivery } from "./demo-transport";
import { clientKey, createRequestLimiter, waitedLongEnough } from "./protection";
import { validateSubmission } from "./validation";
import { exampleValues } from "./fields";
import type { FormState } from "./form-state";

const allowRequest = createRequestLimiter();

export async function submitContact(openedAt: number, data: FormData): Promise<FormState> {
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
  if (data.get("intent") === "example") return { status: "example", values: exampleValues };
  if (!result.ok) return { status: "invalid", values: result.values, errors: result.errors };
  if (!waitedLongEnough(openedAt, now)) {
    return { status: "failed", values: result.values, reason: "slow-down" };
  }
  const receipt = await simulateDelivery(result.submission);
  return receipt.ok
    ? { status: "success" }
    : { status: "failed", values: result.values, reason: "unavailable" };
}
