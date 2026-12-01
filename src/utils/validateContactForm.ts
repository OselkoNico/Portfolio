// La comparten la web y la función de servidor (api/contact.ts): por eso importa con extensión .ts
import type { ContactForm, ContactFormErrors } from "../types/contactForm.ts";

export const CONTACT_FORM_LIMITS = {
    name: { min: 2, max: 80 },
    email: { min: 6, max: 254 },
    subject: { min: 3, max: 120 },
    message: { min: 10, max: 2000 }
} as const;

// Una sola dirección: sin espacios, comas, punto y coma ni ángulos (evita listas y cabeceras inyectadas)
const EMAIL_PATTERN = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/;

const DELETE_CHAR_CODE = 127;
const FIRST_PRINTABLE_CHAR_CODE = 32;
const MESSAGE_ALLOWED_CONTROL_CHARS = ["\n", "\r", "\t"];

// Detecta caracteres de control (saltos de línea incluidos) salvo los que se permitan expresamente
function hasControlChars(value: string, allowed: string[] = []): boolean {
    for (const char of value) {
        const code = char.charCodeAt(0);
        const isControl = code < FIRST_PRINTABLE_CHAR_CODE || code === DELETE_CHAR_CODE;
        if (isControl && !allowed.includes(char)) return true;
    }
    return false;
}

export const CONTACT_FORM_ERRORS = {
    nameLength: `El nombre debe tener entre ${CONTACT_FORM_LIMITS.name.min} y ${CONTACT_FORM_LIMITS.name.max} caracteres.`,
    emailInvalid: "Escribe un email válido, por ejemplo nombre@empresa.com.",
    subjectLength: `El asunto debe tener entre ${CONTACT_FORM_LIMITS.subject.min} y ${CONTACT_FORM_LIMITS.subject.max} caracteres.`,
    messageLength: `El mensaje debe tener entre ${CONTACT_FORM_LIMITS.message.min} y ${CONTACT_FORM_LIMITS.message.max} caracteres.`,
    invalidCharacters: "Hay caracteres no permitidos."
};

function isLengthBetween(value: string, limits: { min: number; max: number }): boolean {
    return value.length >= limits.min && value.length <= limits.max;
}

function validateSingleLine(value: string, limits: { min: number; max: number }, lengthError: string): string | undefined {
    if (hasControlChars(value)) return CONTACT_FORM_ERRORS.invalidCharacters;
    if (!isLengthBetween(value, limits)) return lengthError;
    return undefined;
}

export function validateContactForm(form: ContactForm): ContactFormErrors {
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();
    const errors: ContactFormErrors = {};

    const nameError = validateSingleLine(name, CONTACT_FORM_LIMITS.name, CONTACT_FORM_ERRORS.nameLength);
    if (nameError) errors.name = nameError;

    const isEmailValid = isLengthBetween(email, CONTACT_FORM_LIMITS.email) && EMAIL_PATTERN.test(email) && !hasControlChars(email);
    if (!isEmailValid) errors.email = CONTACT_FORM_ERRORS.emailInvalid;

    const subjectError = validateSingleLine(subject, CONTACT_FORM_LIMITS.subject, CONTACT_FORM_ERRORS.subjectLength);
    if (subjectError) errors.subject = subjectError;

    if (hasControlChars(message, MESSAGE_ALLOWED_CONTROL_CHARS)) {
        errors.message = CONTACT_FORM_ERRORS.invalidCharacters;
    } else if (!isLengthBetween(message, CONTACT_FORM_LIMITS.message)) {
        errors.message = CONTACT_FORM_ERRORS.messageLength;
    }

    return errors;
}

export function hasContactFormErrors(errors: ContactFormErrors): boolean {
    return Object.keys(errors).length > 0;
}
