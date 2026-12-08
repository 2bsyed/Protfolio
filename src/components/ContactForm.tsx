"use client";

import React, { useState } from "react";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const validate = (input: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (input.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(input.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (input.subject.trim().length < 3) {
      nextErrors.subject = "Please provide a brief subject.";
    }
    if (input.message.trim().length < 10) {
      nextErrors.message =
        "Please write a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatusMessage(null);
      return;
    }

    setErrors({});
    setStatusMessage(
      "Form validated. No email delivery backend is configured on this static portfolio — connect a form endpoint or reach out via the direct channels."
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-gutter-lg"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="font-label text-label-lg text-light-on-surface"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your name"
            className="w-full px-4 py-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
          />
          {errors.name && (
            <span
              id="contact-name-error"
              role="alert"
              className="font-mono text-label-sm text-light-error"
            >
              {errors.name}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-email"
            className="font-label text-label-lg text-light-on-surface"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@domain.com"
            className="w-full px-4 py-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
          />
          {errors.email && (
            <span
              id="contact-email-error"
              role="alert"
              className="font-mono text-label-sm text-light-error"
            >
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-subject"
          className="font-label text-label-lg text-light-on-surface"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={(e) => handleChange("subject", e.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          placeholder="Research collaboration, engineering role, or inquiry"
          className="w-full px-4 py-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
        />
        {errors.subject && (
          <span
            id="contact-subject-error"
            role="alert"
            className="font-mono text-label-sm text-light-error"
          >
            {errors.subject}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="font-label text-label-lg text-light-on-surface"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          placeholder="Write your message here..."
          className="w-full px-4 py-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
        />
        {errors.message && (
          <span
            id="contact-message-error"
            role="alert"
            className="font-mono text-label-sm text-light-error"
          >
            {errors.message}
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-light-primary text-light-on-primary rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          Send Message
        </button>

        {statusMessage && (
          <p
            role="status"
            aria-live="polite"
            className="font-mono text-mono-sm text-light-on-surface-variant"
          >
            {statusMessage}
          </p>
        )}
      </div>
    </form>
  );
}
