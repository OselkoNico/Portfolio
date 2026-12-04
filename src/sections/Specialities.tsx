import { specialties } from "../data/specialties";
import { useLanguage } from "../hooks/useLanguage";
import { HOME } from "../data/home";
import Card from "../components/ui/Card";
import Eyebrow from "../components/ui/Eyebrow";
import Tag from "../components/ui/Tag";
import { iconNameMap } from "../utils/iconMaps";

export default function Specialities() {
  const language = useLanguage();
  const { eyebrow, title, description } = HOME[language].specialities;

  return (
    <section className="bg-night-deep pb-16">
      <div className="flex flex-col md:flex-row md:justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8 pt-16 pb-8 md:pb-10 max-w-screen-2xl mx-auto">
        <div className="flex-1 flex flex-col gap-2">
          <Eyebrow text={eyebrow} />
          <h2 className="text-2xl font-bold leading-tight text-balance">{title}</h2>
        </div>

        <p className="flex-1 text-slate-300/90 text-sm text-pretty md:self-end">
          {description}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto">
        {specialties[language].map((specialty) => {
            const Icon = iconNameMap[specialty.icon];
            return(
                <Card key={specialty.title}>
                    <div className="flex flex-col gap-4">
                        <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800" aria-hidden="true">
                            <Icon size={20} className="text-cyan-400" />
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-medium tracking-wide text-cyan-300">{specialty.label}</span>
                            <h3 className="text-lg font-bold text-white text-balance">{specialty.title}</h3>
                        </div>

                        <p className="text-sm text-slate-300/90 text-pretty">{specialty.description}</p>

                        <div className="flex flex-wrap gap-2">
                            {specialty.tech.map((tech) => (
                                <Tag key={tech} text={tech} />
                            ))}
                        </div>
                    </div>
                </Card>
            );
        })}
      </div>
    </section>
  );
}
