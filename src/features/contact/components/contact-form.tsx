"use client";

import { useActionState, useEffect } from "react";
import { Button } from "@/components/primitives/button";
import { Link } from "@/components/primitives/link";
import { contactCopy } from "../copy";
import { projectTypes, startTimes, textLimits } from "../fields";
import type { ContactAction, FieldName } from "../form-state";
import { fieldId, fieldLabels, FocusMessage, RadioFields, TextField } from "./form-fields";

const feedbackId = "contato-retorno";

export function ContactForm({ action }: { action: ContactAction }) {
  const [state, formAction, pending] = useActionState(action, { status: "initial" }, "/");
  const errors = state.status === "invalid" ? state.errors : {};
  const invalidFields = (Object.keys(fieldLabels) as FieldName[]).filter((name) => errors[name]);
  const values = "values" in state ? state.values : undefined;
  const focusId =
    state.status === "initial"
      ? undefined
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
      <form
        action={formAction}
        onSubmit={(event) => {
          if (pending) event.preventDefault();
        }}
      >
        <input type="hidden" name="intent" value="example" />
        <Button type="submit" variant="secondary" loading={pending}>
          {contactCopy.example}
        </Button>
      </form>
      <form
        key={"formKey" in state ? state.formKey : undefined}
        action={formAction}
        noValidate
        className="mt-6 flex flex-col gap-6"
        onSubmit={(event) => {
          if (pending) event.preventDefault();
        }}
      >
        <div hidden>
          <label htmlFor="contato-website">Site</label>
          <input id="contato-website" name="website" type="text" autoComplete="off" tabIndex={-1} />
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
        <RadioFields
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
        <RadioFields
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
        <div>
          <Button type="submit" loading={pending}>
            Simular envio
          </Button>
          <p role="status" className="mt-2 text-text-secondary">
            {pending && contactCopy.pending}
          </p>
        </div>
      </form>
    </div>
  );
}
