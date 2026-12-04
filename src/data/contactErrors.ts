import { CONTACT_FORM_ERRORS, CONTACT_FORM_LIMITS } from "../utils/validateContactForm";

// El servidor devuelve los mensajes en español. Las claves mantienen compatible ese contrato.
export const ENGLISH_CONTACT_ERRORS = new Map([
    [CONTACT_FORM_ERRORS.nameLength, `Enter a name between ${CONTACT_FORM_LIMITS.name.min} and ${CONTACT_FORM_LIMITS.name.max} characters.`],
    [CONTACT_FORM_ERRORS.emailInvalid, "Enter a valid email address, such as name@company.com."],
    [CONTACT_FORM_ERRORS.subjectLength, `Enter a subject between ${CONTACT_FORM_LIMITS.subject.min} and ${CONTACT_FORM_LIMITS.subject.max} characters.`],
    [CONTACT_FORM_ERRORS.messageLength, `Enter a message between ${CONTACT_FORM_LIMITS.message.min} and ${CONTACT_FORM_LIMITS.message.max} characters.`],
    [CONTACT_FORM_ERRORS.invalidCharacters, "This field contains characters that aren’t allowed."]
]);

export const ENGLISH_CONTACT_ERROR_FALLBACK = "Check this field and try again.";
