import type { ContactSubmission } from "./validation";

export type ContactTransport = (submission: ContactSubmission) => Promise<{ ok: boolean }>;

// A demonstração roda com o mesmo transporte em todos os ambientes.
export const simulateDelivery: ContactTransport = async () => ({ ok: true });
