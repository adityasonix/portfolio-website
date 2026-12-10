import { useState } from "react"

interface spoilerTextProp {
    spoilerText : string
    originalLang : string
}

const ReviewSpoiler = ({ spoilerText, originalLang } : spoilerTextProp) => {

    const parsedSpoilerText = spoilerText.split('\n')
    const [isExpanded, setIsExpanded] = useState(false)

    const onToggle = () => {
        setIsExpanded(prevExpandValue => !prevExpandValue)
    }

    return (
        <div className="bg-linear-to-br from-taupe-300/50 to-taupe-400/50 p-3 max-w-15/16 sm:max-w-9/10 rounded-3xl overflow-hidden transition-all duration-300">
            <div className="flex items-start cursor-pointer" onClick={onToggle}>
                <h2 className='mx-auto text-review text-center font-homet font-bold tracking-[-1%] sm:text-xl'>
                    {originalLang === 'EN' ? 'Review (Spoilers)' : 'Comments (No Spoilers)'}
                    <img className={`sm:max-w-9 max-w-7 inline ${isExpanded ? "rotate-180 pt-px" : "pb-px"}`} src="/spoilerexpand.svg" />
                </h2>
            </div>
            <div className={`flex flex-col gap-2 pt-3 overflow-hidden transition-all duration-300 ${isExpanded ? "" : "hidden"}`}>
                <div className="container h-px bg-gradient-to-r from-transparent via-zinc-50 to-transparent mb-2"></div>
                {
                    parsedSpoilerText.map((p, index) => (
                        <div key={index} className="text-review text-sm sm:text-base font-en-review">{p}</div>
                    ))
                }
            </div>
        </div>
    )
}

export default ReviewSpoiler