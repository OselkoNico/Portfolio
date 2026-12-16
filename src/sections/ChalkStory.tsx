import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CHALK_TEACHER } from "../data/chalkTeacher";
import { PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";

export default function ChalkStory() {
    const language = useLanguage();
    const copy = CHALK_TEACHER[language];

    return (
        <>
            <section id="architecture" className="inner-page-width split-section">
                <div>
                    <h2 className="section-title">{copy.architecture}</h2>
                </div>
                <div>
                    {copy.decisions.map(({ question, answer }, index) => (
                        <details key={question} open={index === 0} className="disclosure">
                            <summary>{question}</summary>
                            <p>{answer}</p>
                        </details>
                    ))}
                </div>
            </section>
            <div className="inner-page-width pb-12">
                <Link to={PAGE_PATHS[language].projects} className="inline-flex min-h-11 items-center gap-2 text-cyan-400 hover:underline">
                    <ArrowLeft size={18} aria-hidden="true" /> {copy.back}
                </Link>
            </div>
        </>
    );
}
