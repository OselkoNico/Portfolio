import { useId } from "react";
import { useLanguage } from "../hooks/useLanguage";
import Card from "../components/ui/Card";
import { ABOUT_PAGE } from "../data/aboutPage";
import { ENGLISH_CONTACT_ERRORS, ENGLISH_CONTACT_ERROR_FALLBACK } from "../data/contactErrors";
import { CONTACT_EMAIL } from "../data/contact";
import { useContactForm } from "../hooks/useContactForm";
import type { ContactForm as ContactValues } from "../types/contactForm";

const FIELD_STYLE = "min-h-11 w-full min-w-0 rounded-lg border bg-slate-800 px-3 py-2.5 text-white caret-cyan-400";

interface ContactFieldProps {
    name: keyof ContactValues;
    value: string;
    error?: string;
    isReadOnly: boolean;
    onChange: (field: keyof ContactValues, value: string) => void;
    onBlur: (field: keyof ContactValues, value: string) => void;
}

function ContactField({ name, value, error, isReadOnly, onChange, onBlur }: ContactFieldProps) {
    const language = useLanguage();
    const id = useId();
    const errorId = `${id}-error`;
    const label = ABOUT_PAGE[language].form.fields[name];
    const errorMessage = error && language === "en"
        ? ENGLISH_CONTACT_ERRORS.get(error) ?? ENGLISH_CONTACT_ERROR_FALLBACK
        : error;
    const controlProps = {
        id,
        name,
        value,
        required: true,
        readOnly: isReadOnly,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: `${FIELD_STYLE} ${error ? "border-red-400" : "border-slate-400 focus-visible:border-cyan-400"}`,
        onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(name, event.currentTarget.value),
        onBlur: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => onBlur(name, event.currentTarget.value)
    };

    return (
        <div className="min-w-0 space-y-1.5">
            <label htmlFor={id} className="block text-sm">{label}</label>
            {name === "message"
                ? <textarea {...controlProps} rows={4} className={`${controlProps.className} block resize-y`} />
                : <input {...controlProps} type={name === "email" ? "email" : "text"} autoComplete={name === "subject" ? undefined : name} />}
            {errorMessage && <p id={errorId} className="text-sm text-red-400">{errorMessage}</p>}
        </div>
    );
}

export default function ContactForm() {
    const formCopy = ABOUT_PAGE[useLanguage()].form;
    const { formRef, values, errors, touched, status, handleChange, handleBlur, handleSubmit } = useContactForm();
    const titleId = useId();
    const isSending = status === "sending";
    const fieldHandlers = { onChange: handleChange, onBlur: handleBlur, isReadOnly: isSending };

    return (
        <Card className="min-w-0">
            <h3 id={titleId} className="text-lg leading-tight font-bold">{formCopy.title}</h3>
            <form ref={formRef} aria-labelledby={titleId} noValidate onSubmit={handleSubmit} className="relative mt-3.5 space-y-3.5">
                <div className="grid gap-3.5 sm:grid-cols-2">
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
                <div className="flex flex-col items-start gap-3">
                    <button
                        type="submit"
                        disabled={isSending}
                        className="compact-action primary-action cursor-pointer disabled:cursor-wait disabled:opacity-70"
                    >
                        {isSending ? formCopy.sending : formCopy.submit}
                    </button>
                    <p role="status" className={status === "sent" ? "text-sm text-cyan-300" : "text-sm text-red-400 empty:absolute"}>
                        {status === "sent" && formCopy.success}
                        {status === "rate-limited" && formCopy.tooMany}
                        {status === "error" && (
                            <>
                                {formCopy.error}{" "}
                                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 min-w-11 items-center rounded-sm break-all underline hover:text-white focus-visible:text-white">{CONTACT_EMAIL}</a>.
                            </>
                        )}
                    </p>
                </div>
            </form>
        </Card>
    );
}
