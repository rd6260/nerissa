"use client";

import { useActionState, useRef, useState } from "react";
import { joinWaitlist, type JoinState } from "./actions";

const initial: JoinState = { status: "idle" };

type FieldKey = "name" | "email";

export function WaitlistForm() {
  const [state, action, pending] = useActionState(joinWaitlist, initial);
  const [errors, setErrors] = useState<Record<FieldKey, boolean>>({
    name: false,
    email: false,
  });
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    name: false,
    email: false,
  });

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const validateField = (key: FieldKey, el: HTMLInputElement | null) => {
    if (!el) return false;
    const invalid = !el.validity.valid;
    setErrors((prev) => (prev[key] === invalid ? prev : { ...prev, [key]: invalid }));
    return invalid;
  };

  const handleBlur = (key: FieldKey, el: HTMLInputElement | null) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    validateField(key, el);
  };

  const handleInput = (key: FieldKey, el: HTMLInputElement | null) => {
    if (touched[key] && el?.validity.valid) {
      setErrors((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    setTouched({ name: true, email: true });
    const nameInvalid = validateField("name", nameRef.current);
    const emailInvalid = validateField("email", emailRef.current);

    if (nameInvalid || emailInvalid) {
      event.preventDefault();
      if (nameInvalid) {
        nameRef.current?.focus();
      } else {
        emailRef.current?.focus();
      }
    }
  };

  if (state.status === "success") {
    return (
      <div className="waitlist-form" aria-labelledby="waitlist-form-heading">
        <h3 id="waitlist-form-heading" className="visually-hidden">
          Waitlist Registration
        </h3>
        <div
          id="waitlistStatus"
          className="form-status"
          role="status"
          aria-live="polite"
        >
          <strong>
            No. {String(state.position).padStart(3, "0")} — Thank you, {state.name}.
          </strong>{" "}
          Early access request received. We will follow up by email.
        </div>
      </div>
    );
  }

  return (
    <form
      action={action}
      onSubmit={handleSubmit}
      className="waitlist-form"
      id="waitlistForm"
      aria-labelledby="waitlist-form-heading"
      noValidate
    >
      <h3 id="waitlist-form-heading" className="visually-hidden">
        Waitlist Registration
      </h3>

      <div className="form-field">
        <label htmlFor="fullName">
          Full name <span aria-hidden="true">*</span>
        </label>
        <input
          ref={nameRef}
          type="text"
          id="fullName"
          name="name"
          autoComplete="name"
          placeholder="Adv. A. Singhania"
          required
          minLength={2}
          maxLength={100}
          className={errors.name ? "user-invalid-fallback" : undefined}
          aria-invalid={errors.name ? "true" : "false"}
          aria-describedby={errors.name ? "fullNameError" : undefined}
          onBlur={(e) => handleBlur("name", e.currentTarget)}
          onInput={(e) => handleInput("name", e.currentTarget)}
        />
        <div id="fullNameError" className="field-error" hidden={!errors.name}>
          Please enter your full name (at least 2 characters).
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="emailAddress">
          Email address <span aria-hidden="true">*</span>
        </label>
        <input
          ref={emailRef}
          type="email"
          id="emailAddress"
          name="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="advocate@chambers.in"
          required
          maxLength={254}
          className={errors.email ? "user-invalid-fallback" : undefined}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "emailError" : undefined}
          onBlur={(e) => handleBlur("email", e.currentTarget)}
          onInput={(e) => handleInput("email", e.currentTarget)}
        />
        <div id="emailError" className="field-error" hidden={!errors.email}>
          Please enter a valid email address (for example, name@chambers.in).
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn btn--white btn--full"
        id="waitlistSubmitBtn"
      >
        {pending ? "Submitting..." : "Get Early Access"}
      </button>

      <div
        id="waitlistStatus"
        className="form-status"
        role="status"
        aria-live="polite"
        hidden={state.status !== "error"}
      >
        {state.status === "error" ? state.message : ""}
      </div>
    </form>
  );
}
