import { useState, type FormEvent } from "react";
import { COURSE_WHATSAPP_NUMBER } from "@/lib/course-contact";

type Errors = { name?: string; email?: string };

export function EnrollmentSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [fallbackUrl, setFallbackUrl] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setFallbackUrl("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const nextErrors: Errors = {};

    if (cleanName.length < 2 || cleanName.length > 120) {
      nextErrors.name = "Enter your name (2 to 120 characters).";
    }
    if (
      cleanEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = (["name", "email"] as const).find((key) => nextErrors[key]);
      if (first) document.getElementById(`enrollment-${first}`)?.focus();
      return;
    }

    const message = [
      "Assalamu alaikum, I would like to enrol in Tuhfatul Atfaal.",
      `Full name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      "Course fee: £45",
      "Please send me the institute's bank transfer details.",
      "I understand my place is confirmed once the transfer is received and verified.",
    ].join("\n");
    const url = new URL(`https://wa.me/${COURSE_WHATSAPP_NUMBER}`);
    url.searchParams.set("text", message);

    const whatsappWindow = window.open(url.toString(), "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setStatus("WhatsApp opened with your draft. Review it and tap Send.");
    } else {
      setFallbackUrl(url.toString());
      setStatus("Your browser blocked the new tab. Use the link below to open WhatsApp.");
    }
  }

  const fieldError = (key: keyof Errors) =>
    errors[key]
      ? {
          "aria-invalid": true as const,
          "aria-describedby": `enrollment-${key}-error`,
        }
      : {};

  return (
    <section className="raajih-enquire" id="enrol" aria-labelledby="enrol-title">
      <div className="ei-shell">
        <div className="ei-opening">
          <h2 id="enrol-title">
            Enrol by
            <br />
            <em>bank transfer.</em>
          </h2>
          <p className="ei-lead">
            Request the institute’s bank details in WhatsApp. Your place is
            confirmed once the £45 transfer is received and verified.
          </p>
        </div>

        <div className="ei-content">
          <div className="ei-form-panel">
            <div className="ei-course-summary" aria-label="Course and fee">
              <div>
                <span>Course</span>
                <strong>Tuhfatul Atfaal</strong>
              </div>
              <div>
                <span>One-time fee</span>
                <strong>£45</strong>
              </div>
            </div>

            <form className="ei-form" onSubmit={onSubmit} noValidate>
              <div className="ei-short-fields">
                <div className="ei-field">
                  <label htmlFor="enrollment-name">Full name</label>
                  <input
                    id="enrollment-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setErrors((current) => ({ ...current, name: undefined }));
                    }}
                    {...fieldError("name")}
                  />
                  {errors.name && (
                    <p className="ei-error" id="enrollment-name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="ei-field">
                  <label htmlFor="enrollment-email">Email address</label>
                  <input
                    id="enrollment-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setErrors((current) => ({ ...current, email: undefined }));
                    }}
                    {...fieldError("email")}
                  />
                  {errors.email && (
                    <p className="ei-error" id="enrollment-email-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <p className="ei-transfer-note" id="enrollment-note">
                Your name and email are added to a WhatsApp draft only after
                you continue. Review the message and tap Send; the institute
                will reply with transfer details. This page does not collect
                payment details or confirm payment automatically.
              </p>

              <div className="ei-submit-row">
                <button
                  type="submit"
                  className="ei-submit"
                  aria-describedby="enrollment-note"
                >
                  <span>Request details in WhatsApp</span>
                  <span aria-hidden="true" className="ei-submit-arrow">
                    ↗
                  </span>
                </button>
              </div>

              <div className="ei-status-area" aria-live="polite">
                {status && (
                  <p className="ei-whatsapp-status" role="status">
                    {status}
                  </p>
                )}
                {fallbackUrl && (
                  <a
                    className="ei-fallback-link"
                    href={fallbackUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open WhatsApp draft
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}