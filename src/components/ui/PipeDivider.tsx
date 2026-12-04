import Valve from "./Valve";

interface PipeDividerProps {
    /** Invierte la tubería para que cambie de lado respecto a la anterior. */
    isFlipped?: boolean;
}

const FLANGE_STYLE = "absolute top-[15px] z-10 h-3.5 w-1.5 border border-cyan-400 bg-night";

/** Separador de secciones: tubería de doble línea con dos codos, una válvula y unas bridas. */
export default function PipeDivider({ isFlipped = false }: PipeDividerProps) {
    return (
        <div aria-hidden="true" className={`relative h-22 ${isFlipped ? "-scale-x-100" : ""}`}>
            <span className="absolute top-[18px] left-0 h-[34px] w-[68%] rounded-tr-[28px] border-t-8 border-r-8 border-double border-pipe" />
            <span className="absolute top-[52px] right-0 left-[calc(68%-8px)] h-7 rounded-bl-[28px] border-b-8 border-l-8 border-double border-pipe" />
            <Valve className="absolute top-2 left-[22%] z-10 h-7 w-11" />
            <span className={`${FLANGE_STYLE} left-[48%]`} />
            <span className={`${FLANGE_STYLE} left-[calc(48%+8px)]`} />
        </div>
    );
}
