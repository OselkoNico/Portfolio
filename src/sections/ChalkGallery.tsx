import { useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { CHALK_TEACHER } from "../data/chalkTeacher";
import { useLanguage } from "../hooks/useLanguage";
import type { ChalkScreenshot } from "../types/chalkTeacher";

function Screenshot({ image }: { image: ChalkScreenshot }) {
    const copy = CHALK_TEACHER[useLanguage()];
    const dialog = useRef<HTMLDialogElement>(null);
    const [isZoomed, setIsZoomed] = useState(false);
    const zoomLabel = isZoomed ? copy.fit : copy.zoom;
    const imageClass = isZoomed ? "max-w-none" : "w-full";

    return (
        <>
            <button type="button" className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-600 hover:border-cyan-400"
                aria-label={`${copy.enlarge} · ${image.label}`} onClick={() => dialog.current?.showModal()}>
                <img src={image.src} alt={image.alt} loading="lazy" width="1440" height="868" className="w-full" />
                <span className="absolute right-2 bottom-2 rounded-lg bg-night p-3"><Maximize2 size={18} aria-hidden="true" /></span>
            </button>
            <dialog ref={dialog} onClose={() => setIsZoomed(false)} aria-label={image.label}
                className="m-auto w-[96vw] max-w-[94rem] rounded-xl bg-night p-3 text-white backdrop:bg-black/85">
                <div className="mb-2 flex justify-between">
                    <button className="compact-action secondary-action" type="button" onClick={() => setIsZoomed(!isZoomed)}>{zoomLabel}</button>
                    <button className="compact-action gap-2 hover:text-cyan-400" type="button" onClick={() => dialog.current?.close()}>
                        <X size={18} aria-hidden="true" /> {copy.close}
                    </button>
                </div>
                <div className="max-h-[70dvh] overflow-auto" role="region" aria-label={image.label} tabIndex={0}>
                    <img loading="lazy" src={image.src} alt={image.alt} className={imageClass} />
                </div>
            </dialog>
        </>
    );
}

export default function ChalkGallery() {
    const { screenshots, gallery } = CHALK_TEACHER[useLanguage()];

    return (
        <section className="bg-night-deep" aria-label={gallery}>
            {screenshots.map((image, index) => (
                <article key={image.src} className="inner-page-width split-section group items-center sm:even:grid-cols-[minmax(0,1fr)_35%]">
                    <div className="space-y-4">
                        <p className="text-sm text-cyan-400">{index + 1} / {screenshots.length}</p>
                        <h2 className="section-title">{image.label}</h2>
                        <p className="copy-text">{image.caption}</p>
                    </div>
                    <div className="min-w-0 sm:group-even:order-first">
                        <Screenshot image={image} />
                    </div>
                </article>
            ))}
        </section>
    );
}
