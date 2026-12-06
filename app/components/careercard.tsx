import type { expDetailType } from "~/utils/interfaces";

const CareerCard = ({expDetail}: expDetailType) => {
    return (
        <div className="flex flex-col items-center bg-linear-to-br from-taupe-300/50 to-taupe-400/50 p-5 rounded-2xl shadow-inner shadow-light-100/20">
            <div className="text-review font-thin pb-1 text-xs sm:text-base">
                {expDetail.timeline}
            </div>
            <div className="text-review font-bold pb-3 text-base sm:text-xl">
                {expDetail.title}
            </div>
            <div className="container h-px bg-gradient-to-r from-transparent via-zinc-50 to-transparent"></div>
            <div className="text-subtitle p-2 text-xs sm:text-sm">
                {expDetail.expText}
            </div>
        </div>
    )
}

export default CareerCard;