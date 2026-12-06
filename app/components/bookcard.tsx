import { handleImageError } from "~/utils/handlefallback";
import { toBookSlug } from "~/utils/booktitleparser";
import type { bookDetailType } from "~/utils/interfaces";

interface bookDetailProp {
    bookOverview : bookDetailType;
}

const BookCard = ({ bookOverview } : bookDetailProp) => {

    const parsedTitle = toBookSlug(bookOverview.titleen);

    return (
        <button className="h-full w-full cursor-pointer">
            <a href={`bookshelf/${bookOverview.id}/${parsedTitle}`}>
                {/* <div className="flex overflow-hidden bg-linear-to-br from-gray-700/50 to-stone-800/50 rounded-xl cursor-pointer shadow-inner shadow-light-100/20"> */}
                <div className="flex overflow-hidden bg-bookcard rounded-xl cursor-pointer shadow-inner shadow-light-100/20">
                    <img className="rounded-xl object-scale-down max-h-42 sm:max-h-56" onError={handleImageError} src={bookOverview.cover} alt={`Cover of the book ${bookOverview.titleen}`} />
                    <div className="flex grow flex-col justify-center items-center gap-4 sm:gap-8 p-2 sm:p-4">
                        <div className="flex flex-col items-center gap-1">
                            <div className="text-subtitle text-tiny"> TITLE </div>
                            <div className="text-review text-xs sm:text-sm font-bold"> {bookOverview.titleen} </div>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <div className="text-subtitle text-tiny"> AUTHOR </div>
                            <div className="text-review text-xs sm:text-sm"> {bookOverview.author} </div>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <div className="text-subtitle text-tiny"> GENRE </div>
                            <div className="text-review text-xs sm:text-sm"> {bookOverview.genre} </div>
                        </div>
                    </div>
                </div>
            </a>
        </button>
    )
}

export default BookCard;