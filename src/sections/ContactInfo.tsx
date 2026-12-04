import { ABOUT_PAGE } from "../data/aboutPage";
import { useLanguage } from "../hooks/useLanguage";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "../data/contact";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export default function ContactInfo() {
    const { channelsTitle, description, copyLabel, copiedMessage, copyError, linkedinLabel, githubLabel } = ABOUT_PAGE[useLanguage()].contact;
    const { status, copy } = useCopyToClipboard();
    const copyStatus = status === "copied" ? copiedMessage : status === "error" ? copyError : "";

    return (
        <div className="min-w-0">
            <h3 className="mb-2 text-lg leading-tight font-bold">{channelsTitle}</h3>
            <p className="text-slate-300">{description}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 max-w-full items-center rounded-sm wrap-anywhere text-cyan-300 underline underline-offset-3 hover:text-white">
                {CONTACT_EMAIL}
            </a>
            <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => copy(CONTACT_EMAIL)} className="compact-action secondary-action cursor-pointer">
                    {copyLabel}
                </button>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="compact-action secondary-action">{linkedinLabel}</a>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="compact-action secondary-action">{githubLabel}</a>
            </div>
            <p role="status" className="mt-1.5 text-sm text-slate-300">{copyStatus}</p>
        </div>
    );
}
