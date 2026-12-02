import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { stats } from "../data/stats";
import { ArrowRight, FileUser, BadgeCheck, CircleCheck, MapPin } from "lucide-react";
import CodeWindow from "../components/ui/CodeWindow";
import Card from "../components/ui/Card";
import avatar112 from "../assets/avatar-112.webp?no-inline";
import avatar168 from "../assets/avatar-168.webp?no-inline";
import { CV_PATH } from "../data/contact";
import { HERO } from "../data/hero";
import type { HeroCodeLine } from "../types/hero";

const CODE_VALUE_COLOR = "text-cyan-300";

function DeveloperCodeLine({ line }: { line: HeroCodeLine }) {
  if (line.type === "array") {
    return (
      <>
        <p className="pl-4">{line.key}: [</p>
        <p className={`pl-8 ${CODE_VALUE_COLOR}`}>{line.value.map((value) => JSON.stringify(value)).join(", ")}</p>
        <p className="pl-4">],</p>
      </>
    );
  }

  return (
    <p className="pl-4">
      {line.key}: <span className={line.type === "boolean" ? `${CODE_VALUE_COLOR} font-bold` : CODE_VALUE_COLOR}>{JSON.stringify(line.value)}</span>,
    </p>
  );
}

function DeveloperCode() {
  const { fileName, variableName, typeName, lines } = HERO.code;

  return (
    <CodeWindow fileName={fileName}>
      <p>
        <span className="text-purple-300">const </span>
        <span className={CODE_VALUE_COLOR}>{variableName}</span>
        : <span className={CODE_VALUE_COLOR}>{typeName}</span> = {"{"}
      </p>
      {lines.map((line) => <DeveloperCodeLine key={line.key} line={line} />)}
      <p>{"};"}</p>
    </CodeWindow>
  );
}

export default function Hero() {
  const navigate = useNavigate();

  const githubHandle = HERO.githubUrl.replace("https://", "");

  return (
    <section className="flex flex-col lg:flex-row gap-10 lg:gap-8 px-4 sm:px-6 lg:px-8 py-8 lg:py-6 max-w-screen-2xl mx-auto">
      <div className="flex-1 min-w-0 flex flex-col gap-6">
        <div>
          <span className="flex items-center gap-2 text-xs font-medium text-slate-300 bg-slate-800/50 border border-slate-700 rounded-full px-3 py-1 w-fit">
            <MapPin size={14} className="shrink-0 text-cyan-400" aria-hidden="true" />
            {HERO.locationAndAvailability}
          </span>
        </div>

        <section className="flex flex-col gap-2">
          <span className="text-xs font-medium tracking-wide text-cyan-400">{HERO.eyebrow}</span>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight text-balance">{HERO.name}</h1>
          <p className="text-lg sm:text-xl font-semibold text-cyan-400">
            {HERO.subtitle}
          </p>
          <p className="text-slate-300/90 max-w-prose">
            {HERO.description}
          </p>
        </section>

        <div className="flex flex-wrap gap-4">
          <Button variant="primary" onClick={() => navigate("/proyectos")}>
            {HERO.projectsLabel} <ArrowRight size={18} aria-hidden="true" />
          </Button>
          
            <a href={CV_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg font-semibold cursor-pointer transition-colors text-white bg-slate-800 border border-slate-600 hover:bg-slate-700 flex items-center justify-center gap-2 w-fit">
            <FileUser size={18} className={CODE_VALUE_COLOR} aria-hidden="true" /> {HERO.cvLabel}
          </a>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className={`text-2xl font-bold ${stat.highlight ? CODE_VALUE_COLOR : "text-white"}`}>
                {stat.value}
              </span>
              <span className="text-xs text-slate-400">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <Card className="shadow-[0_0_40px_rgba(34,211,238,0.15)]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={avatar112}
                  srcSet={`${avatar112} 2x, ${avatar168} 3x`}
                  width={56}
                  height={56}
                  decoding="async"
                  alt={HERO.shortName}
                  className="w-14 h-14 rounded-xl object-cover"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-cyan-400 rounded-full border-2 border-slate-800" aria-hidden="true"></span>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-white">{HERO.shortName}</span>
                  <BadgeCheck size={20} className={CODE_VALUE_COLOR} aria-hidden="true" />
                </div>
                <span className="text-xs text-slate-400">{githubHandle}</span>
              </div>
            </div>

            <DeveloperCode />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-900 border border-slate-700 rounded-lg px-4 py-3">
              <span className="flex items-center gap-2 text-slate-300">
                <CircleCheck size={18} className={`shrink-0 ${CODE_VALUE_COLOR}`} aria-hidden="true" /> {HERO.status.description}
              </span>
              <span className="text-cyan-300 font-medium">{HERO.status.label}</span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
