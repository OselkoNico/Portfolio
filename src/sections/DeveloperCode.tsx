import CodeWindow from "../components/ui/CodeWindow";
import type { HeroCodeLine, HeroContent } from "../types/hero";
import "./HeroCode.css";

const TYPING_DURATION_MS = 1800;
const SYNTAX_COLORS = {
    boolean: "text-purple-300 font-semibold",
    comment: "text-slate-400 italic",
    key: "text-white",
    keyword: "text-purple-300",
    sign: "text-slate-300",
    text: "text-cyan-300",
    type: "text-cyan-400"
};

type CodeToken = [kind: keyof typeof SYNTAX_COLORS, text: string];
type CodeRow = { id: string; tokens: CodeToken[] };

function formatFieldRows({ key, type, value }: HeroCodeLine): CodeRow[] {
    const name: CodeToken = ["key", `  ${key}`];

    if (type !== "array") {
        return [{
            id: key,
            tokens: [name, ["sign", ": "], [type === "boolean" ? "boolean" : "text", JSON.stringify(value)], ["sign", ","]]
        }];
    }

    const items: CodeToken[] = value.flatMap((item, index): CodeToken[] => {
        const token: CodeToken = ["text", JSON.stringify(item)];
        return index === 0 ? [token] : [["sign", ", "], token];
    });

    return [
        { id: key, tokens: [name, ["sign", ": ["]] },
        { id: `${key}-items`, tokens: [["sign", "    "], ...items] },
        { id: `${key}-end`, tokens: [["sign", "  ],"]] }
    ];
}

function formatCodeRows({ comment, variableName, typeName, lines }: HeroContent["code"]): CodeRow[] {
    return [
        { id: "comment", tokens: [["comment", `// ${comment}`]] },
        { id: "declaration", tokens: [["keyword", "const "], ["key", variableName], ["sign", ": "], ["type", typeName], ["sign", " = {"]] },
        ...lines.flatMap(formatFieldRows),
        { id: "end", tokens: [["sign", "};"]] }
    ];
}

export default function DeveloperCode({ code }: { code: HeroContent["code"] }) {
    const rows = formatCodeRows(code);
    const lengths = rows.map(({ tokens }) => tokens.reduce((length, [, text]) => length + text.length, 0));
    const millisecondsPerCharacter = TYPING_DURATION_MS / lengths.reduce((total, length) => total + length, 0);
    const renderedRows = rows.map(({ id, tokens }, index) => {
        const duration = lengths[index] * millisecondsPerCharacter;
        const delay = lengths.slice(0, index).reduce((total, length) => total + length, 0) * millisecondsPerCharacter;
        const style = {
            animationDelay: `${delay}ms`,
            animationDuration: `${duration}ms`,
            animationTimingFunction: `steps(${lengths[index]})`
        };
        return (
            <span key={id} className="relative block pl-6">
                <span
                    aria-hidden="true"
                    data-line={index + 1}
                    className="absolute left-0 w-[2ch] text-right whitespace-nowrap text-slate-400 before:content-[attr(data-line)]"
                />
                <span className="hero-code-reveal inline-block max-w-full align-top whitespace-pre-wrap wrap-anywhere" style={style}>
                    {tokens.map(([kind, text], tokenIndex) => (
                        <span key={tokenIndex} className={SYNTAX_COLORS[kind]}>{text}</span>
                    ))}
                </span>
                {index < rows.length - 1 ? "\n" : null}
            </span>
        );
    });

    return (
        <CodeWindow fileName={code.fileName}>
            <pre className="whitespace-pre-wrap leading-relaxed"><code>{renderedRows}</code></pre>
        </CodeWindow>
    );
}
