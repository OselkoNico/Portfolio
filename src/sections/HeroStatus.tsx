import { useState } from "react";
import { CircleCheck, Pause, Play } from "lucide-react";
import type { HeroContent } from "../types/hero";
import "./HeroCode.css";

const STATUS_DURATION_SECONDS = 4;

export default function HeroStatus({ status }: { status: HeroContent["status"] }) {
    const [isPaused, setIsPaused] = useState(false);
    const { descriptions, pauseLabel, resumeLabel } = status;
    const buttonLabel = isPaused ? resumeLabel : pauseLabel;
    const ActionIcon = isPaused ? Play : Pause;

    function handleTogglePause() {
        setIsPaused((wasPaused) => !wasPaused);
    }

    return (
        <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs">
            <CircleCheck size={18} className="shrink-0 text-cyan-300" aria-hidden="true" />
            <ul className="sr-only">
                {descriptions.map((description) => <li key={description}>{description}</li>)}
            </ul>
            <div className="grid min-w-0 flex-1 items-center text-slate-300" aria-hidden="true">
                {descriptions.map((description, index) => (
                    <span
                        key={description}
                        className="hero-status-message col-start-1 row-start-1"
                        style={{
                            animationDelay: `${index * STATUS_DURATION_SECONDS}s`,
                            animationDuration: `${descriptions.length * STATUS_DURATION_SECONDS}s`,
                            animationPlayState: isPaused ? "paused" : "running"
                        }}
                    >
                        {description}
                    </span>
                ))}
            </div>
            <button type="button" aria-label={buttonLabel} onClick={handleTogglePause}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded text-slate-300 hover:bg-slate-800 motion-reduce:hidden">
                <ActionIcon size={16} aria-hidden="true" />
            </button>
        </div>
    );
}
