import { hasContactFormErrors, validateContactForm } from "../src/utils/validateContactForm.js";
import type { ContactForm } from "../src/types/contactForm.js";

const MAX_BODY_BYTES = 10 * 1024;
const RESEND_TIMEOUT_MS = 8000;
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const EMAIL_SUBJECT = "Nuevo mensaje desde el portfolio";
// Remitente de pruebas de Resend: solo entrega al email de la cuenta, que es el destino
const DEFAULT_FROM = "Portfolio <onboarding@resend.dev>";

type BodyResult =
    | { ok: true; text: string }
    | { ok: false; status: 400 | 413 };

function jsonResponse(status: number, body: object, headers: Record<string, string> = {}): Response {
    return new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers }
    });
}

// Lee el cuerpo contando bytes: Content-Length puede faltar o mentir
async function readBodyWithLimit(request: Request): Promise<BodyResult> {
    if (!request.body) return { ok: false, status: 400 };
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        totalBytes += value.byteLength;
        if (totalBytes > MAX_BODY_BYTES) {
            await reader.cancel();
            return { ok: false, status: 413 };
        }
        chunks.push(value);
    }

    return { ok: true, text: new TextDecoder().decode(Buffer.concat(chunks)) };
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toContactPayload(value: unknown): (ContactForm & { website: string }) | null {
    if (!isRecord(value)) return null;
    const { name, email, subject, message, website = "" } = value;
    const fields = [name, email, subject, message, website];
    if (!fields.every((field) => typeof field === "string")) return null;
    return { name: String(name), email: String(email), subject: String(subject), message: String(message), website: String(website) };
}

function parseJson(text: string): unknown {
    try {
        return JSON.parse(text);
    } catch {
        // JSON mal formado: se trata como cuerpo inválido
        return null;
    }
}

function buildEmailText(form: ContactForm): string {
    return [
        `Nombre: ${form.name.trim()}`,
        `Email: ${form.email.trim()}`,
        `Asunto: ${form.subject.trim()}`,
        "",
        form.message.trim()
    ].join("\n");
}

async function sendWithResend(form: ContactForm): Promise<boolean> {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !to) return false;

    try {
        const response = await fetch(RESEND_ENDPOINT, {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                from: process.env.CONTACT_FROM_EMAIL ?? DEFAULT_FROM,
                to: [to],
                reply_to: form.email.trim(),
                subject: EMAIL_SUBJECT,
                text: buildEmailText(form)
            }),
            signal: AbortSignal.timeout(RESEND_TIMEOUT_MS)
        });
        return response.ok;
    } catch {
        // Red caída o tiempo agotado: se responde 502 sin dar detalles ni registrar el mensaje
        return false;
    }
}

async function handleContact(request: Request): Promise<Response> {
    if (request.method !== "POST") return jsonResponse(405, { ok: false }, { Allow: "POST" });

    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().startsWith("application/json")) return jsonResponse(415, { ok: false });

    const body = await readBodyWithLimit(request);
    if (!body.ok) return jsonResponse(body.status, { ok: false });

    const payload = toContactPayload(parseJson(body.text));
    if (!payload) return jsonResponse(400, { ok: false });

    // Campo trampa relleno: se finge éxito para no dar pistas al bot
    if (payload.website.trim() !== "") return jsonResponse(200, { ok: true });

    const errors = validateContactForm(payload);
    if (hasContactFormErrors(errors)) return jsonResponse(400, { ok: false, errors });

    const isSent = await sendWithResend(payload);
    return isSent ? jsonResponse(200, { ok: true }) : jsonResponse(502, { ok: false });
}

export default { fetch: handleContact };
