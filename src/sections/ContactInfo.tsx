import { ArrowUpRight, CircleAlert, Copy, CopyCheck, Mail, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import type { IconType } from "react-icons";
import Card from "../components/ui/Card";
import { ABOUT_PAGE } from "../data/aboutPage";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "../data/contact";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

const COPY_ICONS = { idle: Copy, copied: CopyCheck, error: CircleAlert };

function EmailCard() {
    const { email } = ABOUT_PAGE.contact;
    const { status, copy } = useCopyToClipboard();
    const CopyIcon = COPY_ICONS[status];

    return (
        <Card className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                    <Mail size={20} className="shrink-0 text-cyan-400" aria-hidden="true" />
                    <div className="min-w-0">
                        <p className="text-xs font-medium tracking-wide text-slate-400">{email.label}</p>
                        <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 inline-flex min-h-11 min-w-11 items-center rounded-sm font-semibold break-all hover:text-cyan-300 focus-visible:text-cyan-300">
                            {CONTACT_EMAIL}
                        </a>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => copy(CONTACT_EMAIL)}
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center gap-2 rounded-lg bg-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-600 focus-visible:bg-slate-600"
                >
                    <CopyIcon size={16} aria-hidden="true" />
                    <span aria-live="polite">{email.copy[status]}</span>
                </button>
            </div>
            <p className="mt-3 text-xs text-slate-400">{email.note}</p>
        </Card>
    );
}

interface SocialTileProps {
    href: string;
    title: string;
    subtitle: string;
    icon: IconType;
}

function SocialTile({ href, title, subtitle, icon: Icon }: SocialTileProps) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 rounded-xl border border-slate-800 bg-slate-900 p-4 hover:border-cyan-400/50 hover:bg-slate-800 focus-visible:bg-slate-800 sm:p-6"
        >
            <div className="mb-3 flex items-center justify-between gap-2">
                <Icon size={20} className="text-cyan-400" aria-hidden="true" />
                <ArrowUpRight size={16} className="text-slate-400" aria-hidden="true" />
            </div>
            <p className="font-bold">{title}</p>
            <p className="text-sm text-slate-400">{subtitle}</p>
        </a>
    );
}

export default function ContactInfo() {
    const { location, linkedin, github } = ABOUT_PAGE.contact;

    return (
        <div className="grid min-w-0 grid-cols-2 content-start gap-4">
            <div className="col-span-2 min-w-0">
                <EmailCard />
            </div>
            <Card className="col-span-2">
                <div className="flex items-start gap-3">
                    <MapPin size={20} className="shrink-0 text-cyan-400" aria-hidden="true" />
                    <div className="min-w-0">
                        <p className="text-xs font-medium tracking-wide text-slate-400">{location.label}</p>
                        <p className="mt-1 text-slate-300">{location.value}</p>
                    </div>
                </div>
            </Card>
            <SocialTile href={LINKEDIN_URL} icon={FaLinkedin} {...linkedin} />
            <SocialTile href={GITHUB_URL} icon={SiGithub} {...github} />
        </div>
    );
}
