import type { LanguageKey, LangOption } from "~/utils/interfaces";

const readLangOptions: LangOption[] = [
    { key: "jp", label: "和書紹介" },
    { key: "en", label: "Read in EN" },
    { key: "hi", label: "हिंदी साहित्य" },
];

interface LangSwitchProps {
    selectedLang: LanguageKey
    onLangSwitch: (lang: LanguageKey) => void;
}

const BookLangSwitch = ({ selectedLang, onLangSwitch }: LangSwitchProps) => {

    const activeIndex = Math.max(
        0,
        readLangOptions.findIndex((opt) => opt.key === selectedLang)
    );

    return (
        <div className="flex justify-center mt-1 px-2">
            <div
                role="tablist"
                aria-label="Language filter"
                className="relative grid grid-cols-3 items-center w-full max-w-xl h-10 p-1 bg-stone-500 rounded-full text-white font-semibold select-none"
            >
                <span
                    aria-hidden="true"
                    style={{ transform: `translateX(${activeIndex * 100}%)` }}
                    className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full 
                                border-x-2 border-white bg-stone-600/80
                                transition-transform duration-300 ease-out"
                />

                {readLangOptions.map((opt) => {
                    const isActive = opt.key === selectedLang;
                    return (
                        <button
                            key={opt.key} type="button" role="tab" aria-selected={isActive}
                            onClick={() => onLangSwitch(opt.key)}
                            className={`
                            relative z-10 h-full px-2 rounded-full
                            text-xs sm:text-sm md:text-base leading-none
                            truncate transition-colors duration-200 cursor-pointer
                            ${isActive ? "text-white" : "text-stone-100/85 hover:text-white"}
                        `}
                        >
                            {opt.label}
                        </button>
                    );
                })}
            </div>
        </div>
    )
}

export default BookLangSwitch