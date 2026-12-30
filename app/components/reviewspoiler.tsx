import { useState } from "react"

interface spoilerTextProp {
    spoilerText: string
    originalLang: string
}

const panelId = "review-spoiler-panel";

const ReviewSpoiler = ({ spoilerText, originalLang }: spoilerTextProp) => {

    const parsedSpoilerText = spoilerText.split('\n')
    const [isExpanded, setIsExpanded] = useState(false)

    const onToggle = () => {
        setIsExpanded(prevExpandValue => !prevExpandValue)
    }

    return (
        <section className="w-full rounded-3xl border border-slate-500/25 bg-linear-to-br from-taupe-300/35 to-taupe-400/40 p-4 text-review transition-colors sm:p-6">
            <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={onToggle}
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl py-1 text-left transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-600"
            >
                <span className="font-homet text-base font-bold tracking-tight sm:text-xl">
                    {originalLang.toLowerCase() === "jp" ? "Comments (No Spoilers)" : "Review (Spoilers)" }
                </span>
                <img
                    src="/spoilerexpand.svg"
                    alt=""
                    className={`h-6 w-6 shrink-0 transition-transform duration-300 sm:h-7 sm:w-7 ${isExpanded ? "rotate-180" : ""
                        }`}
                />
            </button>

            <div
                id={panelId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
            >
                <div className="overflow-hidden">
                    <div className="my-4 h-px w-full bg-linear-to-r from-transparent via-slate-600/45 to-transparent" />
                    <div className="max-w-full space-y-4 sm:px-6 font-en-review text-sm leading-relaxed sm:text-base sm:leading-7">
                        {parsedSpoilerText.map((p, index) => (
                            <p key={index}>{p}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ReviewSpoiler