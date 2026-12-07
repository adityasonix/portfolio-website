import type { routeOptionType } from "~/utils/interfaces"

const HomeOptionCard = ({ routeOption, iteratorIndex } : routeOptionType) => {
    return (
        <button className="cursor-pointer">
            <a href={routeOption.link}>
                <div className="animate-rotate-border hover:animate-rotate-border-hover ease-in-out bg-conic/[from_var(--home-border-angle)] from-slate-900 via-slate-400 to-slate-900 p-[3px] rounded-2xl">
                    <div className="flex justify-center items-center bg-linear-to-br from-taupe-400 to-taupe-600 text-parchment py-2 px-6 text-base sm:text-3xl rounded-xl">
                        {routeOption.text} &nbsp;
                        <img className="max-w-4 sm:max-w-9 mt-1" src={routeOption.icon} alt={routeOption.text} />
                    </div>
                </div>
            </a>
        </button>
    )
}

export default HomeOptionCard;