import { connection } from "next/server";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { Grid } from "@/components/layout/grid";

import { ContactForm } from "./contact-form";
import type { FormState } from "../form-state";
import { submitContact } from "../submission";

export async function Contact() {
  // A contagem começa quando o servidor renderiza o formulário para esta solicitação.
  await connection();
  // eslint-disable-next-line react-hooks/purity -- Server Component renderizado sob demanda por connection().
  const openedAt = Date.now();
  async function simulateContact(_state: FormState, data: FormData): Promise<FormState> {
    "use server";
    // O Next protege o horário capturado na referência da ação.
    const result = await submitContact(openedAt, data);
    // Recria os campos nativos com os valores devolvidos, inclusive ao aplicar o mesmo exemplo.
    return "values" in result ? { ...result, formKey: crypto.randomUUID() } : result;
  }

  return (
    <Section spacing="compact" surface="subtle" id="contato" aria-labelledby="contato-titulo">
      <Container>
        <Grid>
          <div className="prime-contact-intro col-span-full md:col-span-4 lg:col-span-5">
            <h2 id="contato-titulo" className="font-display prime-section-heading">
              Contato
            </h2>
            <p className="mt-4 text-pretty text-body-md md:text-body-lg">
              {office.contact.startsWith("[")
                ? "Explore o formulário de demonstração do Studio Arch."
                : office.contactInvitation}
            </p>
            {!office.contact.startsWith("[") && <p className="mt-6">{office.contact}</p>}
          </div>
          <div className="prime-contact-panel col-span-full md:col-span-4 lg:col-span-7">
            <p className="text-pretty">{office.demonstration}</p>
            <p className="mt-2">
              <Link href="/privacidade" appearance="standalone">
                Política de privacidade
              </Link>
            </p>
            <ContactForm action={simulateContact} />
          </div>
        </Grid>
      </Container>
    </Section>
  );
}
