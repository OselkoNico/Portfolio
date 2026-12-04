import type { CSSProperties } from "react";
import CodeWindow from "../components/ui/CodeWindow";
import type { HeroCodeLine, HeroContent } from "../types/hero";
import "./HeroCode.css";

const TYPING_DURATION_MS = 1800;
const CARET_BLINK_COUNT = 3;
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

function formatCodeRows({ comment, variableName, typeName, lines }: HeroContent["code"], isCompact = false): CodeRow[] {
    const fields = isCompact ? lines.filter(({ showOnMobile }) => showOnMobile) : lines;
    const declaration: CodeToken[] = [["keyword", "const "], ["key", variableName]];
    if (!isCompact) declaration.push(["sign", ": "], ["type", typeName]);

    return [
        { id: "comment", tokens: [["comment", `// ${comment}`]] },
        { id: "declaration", tokens: [...declaration, ["sign", " = {"]] },
        ...fields.flatMap(formatFieldRows),
        { id: "end", tokens: [["sign", "};"]] }
    ];
}

function indexCodeRows(rows: CodeRow[]) {
    let characterCount = 0;
    const indexedRows = rows.map(({ id, tokens }) => ({
        id,
        tokens: tokens.map(([kind, text]) => ({
            kind,
            characters: Array.from(text, (value) => ({ value, index: characterCount++ }))
        }))
    }));
    return { indexedRows, characterCount };
}

function AnimatedCode({ rows }: { rows: CodeRow[] }) {
    const plainCode = rows.map(({ tokens }) => tokens.map(([, text]) => text).join("")).join("\n");
    const { indexedRows, characterCount } = indexCodeRows(rows);
    const characterInterval = TYPING_DURATION_MS / characterCount;
    const timing: CSSProperties & { "--hero-code-step": string } = {
        "--hero-code-step": `${characterInterval}ms`,
        animationDuration: `${TYPING_DURATION_MS / CARET_BLINK_COUNT}ms`,
        animationIterationCount: CARET_BLINK_COUNT
    };

    return (
        <div className="hidden sm:block">
            <pre className="sr-only select-none"><code>{plainCode}</code></pre>
            <pre aria-hidden="true" className="hero-code-typing whitespace-pre-wrap leading-relaxed" style={timing}>
                <code>
                    {indexedRows.map(({ id, tokens }, rowIndex) => (
                        <span key={id} className="relative block pl-6">
                            <span
                                data-line={rowIndex + 1}
                                className="absolute left-0 w-[2ch] text-right whitespace-nowrap text-slate-400 before:content-[attr(data-line)]"
                            />
                            <span className="inline-block max-w-full align-top whitespace-pre-wrap wrap-anywhere">
                                {tokens.map(({ kind, characters }) => (
                                    <span key={characters[0]?.index} className={SYNTAX_COLORS[kind]}>
                                        {characters.map(({ value, index }) => (
                                            <span
                                                key={index}
                                                className="hero-code-character"
                                                style={{ animationDelay: `${index * characterInterval}ms` }}
                                            >{value}</span>
                                        ))}
                                    </span>
                                ))}
                            </span>
                            {rowIndex < indexedRows.length - 1 ? "\n" : null}
                        </span>
                    ))}
                </code>
            </pre>
        </div>
    );
}

function CompactCode({ rows }: { rows: CodeRow[] }) {
    return (
        <pre className="whitespace-pre-wrap leading-relaxed wrap-anywhere sm:hidden">
            <code>
                {rows.map(({ id, tokens }, rowIndex) => (
                    <span key={id}>
                        {tokens.map(([kind, text], tokenIndex) => (
                            <span key={tokenIndex} className={SYNTAX_COLORS[kind]}>{text}</span>
                        ))}
                        {rowIndex < rows.length - 1 ? "\n" : null}
                    </span>
                ))}
            </code>
        </pre>
    );
}

export default function DeveloperCode({ code }: { code: HeroContent["code"] }) {
    return (
        <CodeWindow fileName={code.fileName}>
            <CompactCode rows={formatCodeRows(code, true)} />
            <AnimatedCode rows={formatCodeRows(code)} />
        </CodeWindow>
    );
}
