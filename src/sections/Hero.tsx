import { useNavigate } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import Button from "../components/ui/Button";
import { ArrowRight, CircleCheck, FileUser, MapPin } from "lucide-react";
import Card from "../components/ui/Card";
import avatar112 from "../assets/avatar-112.webp?no-inline";
import avatar168 from "../assets/avatar-168.webp?no-inline";
import { PAGE_PATHS } from "../data/routes";
import { CV_PATH } from "../data/contact";
import { HERO } from "../data/hero";
import DeveloperCode from "./DeveloperCode";
import GridZone from "../components/ui/GridZone";

export default function Hero() {
  const language = useLanguage();
  const copy = HERO[language];
  const navigate = useNavigate();

  const githubHandle = copy.githubUrl.replace("https://", "");

  return (
    <GridZone variant="hero">
      <section className="flex flex-col lg:flex-row gap-10 lg:gap-8 px-4 sm:px-6 lg:px-8 py-8 lg:py-6 max-w-screen-2xl mx-auto">
        <div className="flex-1 min-w-0 flex flex-col gap-6">
          <div>
            <span className="flex items-center gap-2 text-xs font-medium text-slate-300 bg-slate-800/50 border border-slate-700 rounded-full px-3 py-1 w-fit">
              <MapPin size={14} className="shrink-0 text-cyan-400" aria-hidden="true" />
              {copy.locationAndAvailability}
            </span>
          </div>

          <section className="flex flex-col gap-2">
            <h1 className="text-4xl sm:text-5xl xl:text-[clamp(3rem,4vw,3.75rem)] font-bold leading-tight text-balance">{copy.headline}</h1>
            <p className="text-lg sm:text-xl font-semibold text-cyan-400 text-balance">
              <span className="block">{copy.name}</span>
              <span className="block text-base sm:text-lg font-medium text-slate-300">{copy.subtitle}</span>
            </p>
            <p className="text-slate-300/90 max-w-prose text-pretty">
              {copy.description}
            </p>
          </section>

          <div className="flex flex-wrap gap-4">
            <Button variant="primary" onClick={() => navigate(PAGE_PATHS[language].projects)}>
              {copy.projectsLabel} <ArrowRight size={18} aria-hidden="true" />
            </Button>
          
              <a href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg font-semibold cursor-pointer transition-colors text-white bg-slate-800 border border-slate-600 hover:bg-slate-700 flex items-center justify-center gap-2 w-fit">
              <FileUser size={18} className="text-cyan-300" aria-hidden="true" /> {copy.cvLabel}
            </a>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <Card className="shadow-feature">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={avatar112}
                  srcSet={`${avatar112} 2x, ${avatar168} 3x`}
                  width={56}
                  height={56}
                  decoding="async"
                  alt=""
                  className="w-14 h-14 rounded-xl object-cover"
                />
                <span className="text-sm text-slate-300">{githubHandle}</span>
              </div>

              <DeveloperCode code={copy.code} />
              <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3">
                <CircleCheck size={18} className="shrink-0 text-cyan-300" aria-hidden="true" />
                {copy.status.description}
              </div>
            </div>
          </Card>
        </div>
      </section>
    </GridZone>
  );
}
