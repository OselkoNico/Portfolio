import { useId } from "react";
import Card from "../components/ui/Card";
import { ABOUT_PAGE } from "../data/aboutPage";
import { CONTACT_EMAIL } from "../data/contact";
import { useContactForm } from "../hooks/useContactForm";
import type { ContactForm as ContactValues } from "../types/contactForm";

const FORM_COPY = ABOUT_PAGE.form;
const FIELD_STYLE = "w-full min-w-0 rounded-lg border bg-slate-800/50 px-4 py-3 text-white placeholder:text-slate-400";

interface ContactFieldProps {
    name: keyof ContactValues;
    value: string;
    error?: string;
    isReadOnly: boolean;
    onChange: (field: keyof ContactValues, value: string) => void;
    onBlur: (field: keyof ContactValues, value: string) => void;
}

function ContactField({ name, value, error, isReadOnly, onChange, onBlur }: ContactFieldProps) {
    const id = useId();
    const errorId = `${id}-error`;
    const { label, placeholder } = FORM_COPY.fields[name];
    const controlProps = {
        id,
        name,
        value,
        placeholder,
        required: true,
        readOnly: isReadOnly,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: `${FIELD_STYLE} ${error ? "border-red-400" : "border-slate-700 focus-visible:border-cyan-400"}`,
        onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(name, event.currentTarget.value),
        onBlur: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => onBlur(name, event.currentTarget.value)
    };

    return (
        <div className="min-w-0 space-y-2">
            <label htmlFor={id} className="block text-sm font-medium text-slate-300">{label}</label>
            {name === "message"
                ? <textarea {...controlProps} rows={5} className={`${controlProps.className} resize-y`} />
                : <input {...controlProps} type={name === "email" ? "email" : "text"} autoComplete={name === "subject" ? undefined : name} />}
            {error && <p id={errorId} className="text-sm text-red-400">{error}</p>}
        </div>
    );
}

export default function ContactForm() {
    const { formRef, values, errors, touched, status, handleChange, handleBlur, handleSubmit } = useContactForm();
    const isSending = status === "sending";
    const fieldHandlers = { onChange: handleChange, onBlur: handleBlur, isReadOnly: isSending };

    return (
        <Card className="min-w-0">
            <h3 className="text-xl font-bold text-balance">{FORM_COPY.title}</h3>
            <p className="mt-1 max-w-prose text-sm text-slate-300">{FORM_COPY.description}</p>
            <form ref={formRef} noValidate onSubmit={handleSubmit} className="relative mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <ContactField name="name" value={values.name} error={touched.name ? errors.name : undefined} {...fieldHandlers} />
                    <ContactField name="email" value={values.email} error={touched.email ? errors.email : undefined} {...fieldHandlers} />
                </div>
                <ContactField name="subject" value={values.subject} error={touched.subject ? errors.subject : undefined} {...fieldHandlers} />
                <ContactField name="message" value={values.message} error={touched.message ? errors.message : undefined} {...fieldHandlers} />
                <div className="absolute -left-[9999px] top-0" aria-hidden="true">
                    <input
                        type="text"
                        name="website"
                        value={values.website}
                        onChange={(event) => handleChange("website", event.currentTarget.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        readOnly={isSending}
                    />
                </div>
                <div className="flex flex-col items-start gap-3 sm:items-end">
                    <button
                        type="submit"
                        disabled={isSending}
                        className="cursor-pointer rounded-lg bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-black enabled:hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
                    >
                        {isSending ? FORM_COPY.sending : FORM_COPY.submit}
                    </button>
                    <p role="status" aria-live="polite" className={status === "sent" ? "text-sm text-cyan-300" : "text-sm text-red-400"}>
                        {status === "sent" && FORM_COPY.success}
                        {status === "rate-limited" && FORM_COPY.tooMany}
                        {status === "error" && (
                            <>
                                {FORM_COPY.error}{" "}
                                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 min-w-11 items-center rounded-sm break-all underline hover:text-white focus-visible:text-white">{CONTACT_EMAIL}</a>.
                            </>
                        )}
                    </p>
                </div>
            </form>
        </Card>
    );
}
