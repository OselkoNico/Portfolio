export interface ContactForm {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactForm, string>>;
