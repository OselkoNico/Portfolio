import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { ContactForm, ContactFormErrors } from "../types/contactForm";
import { hasContactFormErrors, validateContactForm } from "../utils/validateContactForm";

type ContactField = keyof ContactForm;
type ContactPayload = ContactForm & { website: string };
type ContactStatus = "idle" | "sending" | "sent" | "error" | "rate-limited";
type ContactResult = { ok: true } | { ok: false; status: number; errors?: ContactFormErrors };

const EMPTY_VALUES: ContactPayload = { name: "", email: "", subject: "", message: "", website: "" };
const CONTACT_FIELDS: ContactField[] = ["name", "email", "subject", "message"];
const CONTACT_ENDPOINT = "/api/contact";
const SEND_TIMEOUT_MS = 10_000;
const NO_HTTP_STATUS = 0;

function readFieldErrors(body: unknown): ContactFormErrors {
    if (typeof body !== "object" || body === null || !("ok" in body) || body.ok !== false || !("errors" in body)) {
        return {};
    }

    const { errors } = body;
    if (typeof errors !== "object" || errors === null) return {};

    return {
        ...("name" in errors && typeof errors.name === "string" && errors.name ? { name: errors.name } : {}),
        ...("email" in errors && typeof errors.email === "string" && errors.email ? { email: errors.email } : {}),
        ...("subject" in errors && typeof errors.subject === "string" && errors.subject ? { subject: errors.subject } : {}),
        ...("message" in errors && typeof errors.message === "string" && errors.message ? { message: errors.message } : {})
    };
}

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
    let status = NO_HTTP_STATUS;

    try {
        const response = await fetch(CONTACT_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            signal: controller.signal
        });
        status = response.status;

        if (status === 400) {
            const body: unknown = await response.json();
            return { ok: false, status, errors: readFieldErrors(body) };
        }

        if (status === 200) {
            const body: unknown = await response.json();
            if (typeof body === "object" && body !== null && "ok" in body && body.ok === true) return { ok: true };
        }

        return { ok: false, status };
    } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") return { ok: false, status: NO_HTTP_STATUS };
        return { ok: false, status };
    } finally {
        clearTimeout(timeout);
    }
}

export function useContactForm() {
    const [values, setValues] = useState(EMPTY_VALUES);
    const [errors, setErrors] = useState<ContactFormErrors>({});
    const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
    const [status, setStatus] = useState<ContactStatus>("idle");
    const formRef = useRef<HTMLFormElement>(null);
    const shouldFocusError = useRef(false);
    const isSubmitting = useRef(false);

    useEffect(() => {
        if (!shouldFocusError.current) return;

        const field = CONTACT_FIELDS.find((name) => errors[name]);
        const control = field && formRef.current?.elements.namedItem(field);
        if (control instanceof HTMLElement) control.focus();
        shouldFocusError.current = false;
    }, [errors]);

    function handleChange(field: keyof ContactPayload, value: string) {
        setValues((current) => ({ ...current, [field]: value }));
        if (status === "sent") setStatus("idle");
    }

    function handleBlur(field: ContactField, value: string) {
        if (shouldFocusError.current || isSubmitting.current) return;

        const error = validateContactForm({ ...values, [field]: value })[field];
        setTouched((current) => ({ ...current, [field]: true }));
        setErrors((current) => ({ ...current, [field]: error }));
    }

    function showErrors(nextErrors: ContactFormErrors) {
        shouldFocusError.current = true;
        setErrors(nextErrors);
        setTouched({ name: true, email: true, subject: true, message: true });
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (isSubmitting.current) return;

        const nextErrors = validateContactForm(values);
        if (hasContactFormErrors(nextErrors)) {
            setStatus("idle");
            showErrors(nextErrors);
            return;
        }

        isSubmitting.current = true;
        setErrors({});
        setStatus("sending");
        const result = await sendContactMessage(values);
        isSubmitting.current = false;

        if (result.ok) {
            setValues(EMPTY_VALUES);
            setTouched({});
            setStatus("sent");
            return;
        }

        if (result.errors && hasContactFormErrors(result.errors)) {
            showErrors(result.errors);
            setStatus("idle");
            return;
        }

        setStatus(result.status === 429 ? "rate-limited" : "error");
    }

    return { formRef, values, errors, touched, status, handleChange, handleBlur, handleSubmit };
}
