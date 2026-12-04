import { ABOUT_PAGE } from "../data/aboutPage";
import { useLanguage } from "../hooks/useLanguage";

export default function AboutStory() {
    const { title, paragraphs } = ABOUT_PAGE[useLanguage()].story;

    return (
        <section aria-labelledby="about-story" className="max-w-[67ch] space-y-3">
            <h2 id="about-story" className="text-2xl leading-tight font-bold text-balance">{title}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph} className="text-slate-300">{paragraph}</p>)}
        </section>
    );
}
