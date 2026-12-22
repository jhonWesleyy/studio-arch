"use client";

import { useActionState, useEffect, useState, type SubmitEvent } from "react";
import { Button } from "@/components/primitives/button";
import { Link } from "@/components/primitives/link";
import { contactCopy } from "../copy";
import { projectTypes, startTimes, textLimits } from "../fields";
import type { ContactAction, FieldName } from "../form-state";
import { fieldId, fieldLabels, FocusMessage, SelectField, TextField } from "./form-fields";

const feedbackId = "contato-retorno";
const exampleId = "contato-exemplos";

export function ContactForm({ action }: { action: ContactAction }) {
  const [state, formAction, pending] = useActionState(action, { status: "initial" }, "/");
  const [intent, setIntent] = useState<string>();
  const errors = ("errors" in state && state.errors) || {};
  const filling = pending && intent === "example";
  const sending = pending && intent === "send";
  const restarting = pending && intent === "reset";

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    if (pending) {
      event.preventDefault();
      return;
    }
    const submitter = event.nativeEvent.submitter;
    setIntent(submitter instanceof HTMLButtonElement ? submitter.value : "send");
  }
  const invalidFields = (Object.keys(fieldLabels) as FieldName[]).filter((name) => errors[name]);
  const values = "values" in state ? state.values : undefined;
  const focusId =
    state.status === "initial"
      ? undefined
      : state.status === "reset"
        ? exampleId
        : state.status === "example"
          ? fieldId("name")
          : state.status === "invalid" && invalidFields.length === 1
            ? fieldId(invalidFields[0]!)
            : feedbackId;

  useEffect(() => {
    if (focusId) document.getElementById(focusId)?.focus();
  }, [focusId, state]);

  if (state.status === "success") {
    return (
      <div className="mt-8 border-t-default border-border-subtle pt-6">
        <FocusMessage id={feedbackId}>{contactCopy.successTitle}</FocusMessage>
        <p role="status" className="mt-2 text-status-success">
          {contactCopy.success}
        </p>
        <form action={formAction} onSubmit={onSubmit} className="mt-4">
          <Button type="submit" name="intent" value="reset" variant="secondary" loading={pending}>
            {contactCopy.restart}
          </Button>
          <p role="status" className="mt-2 text-text-secondary">
            {restarting && "Reiniciando a simulação…"}
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="mt-6">
      {state.status === "failed" && (
        <p
          id={feedbackId}
          tabIndex={-1}
          autoFocus
          role="status"
          className="mb-4 text-status-danger focus-visible:focus-ring"
        >
          {contactCopy.failures[state.reason]}
        </p>
      )}
      {invalidFields.length > 1 && (
        <div className="mb-6 text-status-danger">
          <FocusMessage id={feedbackId}>{contactCopy.review}</FocusMessage>
          <ul className="mt-2 list-inside list-disc">
            {invalidFields.map((name) => (
              <li key={name}>
                <Link href={"#" + fieldId(name)}>{fieldLabels[name]}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <form action={formAction} noValidate onSubmit={onSubmit} autoComplete="off">
        {/* Define o envio como ação padrão da tecla Enter em um campo. */}
        <button type="submit" name="intent" value="send" hidden />
        <Button
          id={exampleId}
          type="submit"
          name="intent"
          value="example"
          variant="secondary"
          loading={pending}
          autoFocus={state.status === "reset"}
        >
          {contactCopy.example}
        </Button>
        <p role="status" className="text-text-secondary not-empty:mt-2">
          {filling
            ? contactCopy.examplePending
            : state.status === "example" && contactCopy.exampleReady}
        </p>
        <fieldset
          key={"formKey" in state ? state.formKey : undefined}
          disabled={pending}
          className="mt-4 flex min-w-0 flex-col gap-4"
        >
          <div hidden>
            <label htmlFor="contato-website">Site</label>
            <input
              id="contato-website"
              name="website"
              type="text"
              autoComplete="off"
              tabIndex={-1}
            />
          </div>
          <TextField
            name="name"
            maxLength={textLimits.name}
            value={values?.name}
            error={errors.name}
            focus={focusId === fieldId("name")}
          />
          <TextField
            name="email"
            maxLength={textLimits.email}
            value={values?.email}
            error={errors.email}
            focus={focusId === fieldId("email")}
          />
          <SelectField
            name="projectType"
            options={projectTypes}
            value={values?.projectType}
            error={errors.projectType}
            focus={focusId === fieldId("projectType")}
          />
          <TextField
            name="location"
            maxLength={textLimits.location}
            value={values?.location}
            error={errors.location}
            focus={focusId === fieldId("location")}
          />
          <SelectField
            name="startTime"
            options={startTimes}
            value={values?.startTime}
            error={errors.startTime}
            focus={focusId === fieldId("startTime")}
          />
          <TextField
            name="message"
            maxLength={textLimits.message}
            value={values?.message}
            error={errors.message}
            focus={focusId === fieldId("message")}
            help={contactCopy.messageHelp}
          />
        </fieldset>
        <div className="mt-4">
          <Button type="submit" name="intent" value="send" loading={pending}>
            Simular envio
          </Button>
          <p role="status" className="mt-2 text-text-secondary">
            {sending && contactCopy.pending}
          </p>
        </div>
      </form>
    </div>
  );
}
