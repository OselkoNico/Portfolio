import { Navigate, useLocation } from "react-router-dom";
import { CONTACT_HASH, PAGE_PATHS } from "../data/routes";
import { useLanguage } from "../hooks/useLanguage";
import AboutHeader from "../sections/AboutHeader";
import AboutStory from "../sections/AboutStory";
import ContactCTA from "../sections/ContactCTA";
import MilestoneTimeline from "../sections/MilestoneTimeline";
import Specialities from "../sections/Specialities";

export default function About() {
    const { hash, search } = useLocation();
    const paths = PAGE_PATHS[useLanguage()];

    // Los enlaces antiguos del portfolio apuntaban al formulario dentro de Sobre mí.
    if (hash === CONTACT_HASH) return <Navigate to={{ pathname: paths.contact, search }} replace />;

    return (
        <>
            <AboutHeader />
            <AboutStory />
            <MilestoneTimeline />
            <Specialities />
            <ContactCTA />
        </>
    );
}
