import { useLayoutEffect } from "react";
import { SITE_NAME } from "../../data/contact";
import { PAGE_METADATA, SITE_ORIGIN, SOCIAL_COPY } from "../../data/metadata";
import { LANGUAGES, PAGE_PATHS } from "../../data/routes";
import { useLanguage } from "../../hooks/useLanguage";
import { getPageId } from "../../utils/localizedRoutes";

export default function PageMetadata({ pathname }: { pathname: string }) {
    const language = useLanguage();
    const page = getPageId(pathname, language);
    const { title: pageTitle, description } = PAGE_METADATA[language][page ?? "notFound"];
    const { locale, imageAlt } = SOCIAL_COPY[language];
    const title = page === "home" ? `${SITE_NAME} · ${pageTitle}` : `${pageTitle} · ${SITE_NAME}`;
    const url = `${SITE_ORIGIN}${page ? PAGE_PATHS[language][page] : pathname}`;

    useLayoutEffect(() => {
        document.documentElement.lang = language;
        document.title = title;

        const contentBySelector = {
            'meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]': description,
            'meta[property="og:title"], meta[name="twitter:title"]': title,
            'meta[property="og:url"]': url,
            'meta[property="og:locale"]': locale,
            'meta[property="og:image:alt"], meta[name="twitter:image:alt"]': imageAlt
        };

        for (const [selector, content] of Object.entries(contentBySelector)) {
            document.head.querySelectorAll<HTMLMetaElement>(selector).forEach((meta) => { meta.content = content; });
        }
    }, [language, title, description, url, locale, imageAlt]);

    if (!page) return <meta name="robots" content="noindex" />;

    return (
        <>
            <link rel="canonical" href={url} />
            {LANGUAGES.map((option) => (
                <link key={option} rel="alternate" hrefLang={option} href={`${SITE_ORIGIN}${PAGE_PATHS[option][page]}`} />
            ))}
            <link rel="alternate" hrefLang="x-default" href={`${SITE_ORIGIN}${PAGE_PATHS.es[page]}`} />
        </>
    );
}
