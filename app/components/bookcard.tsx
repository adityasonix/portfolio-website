import { handleImageError } from "~/utils/handlefallback";
import { toBookSlug } from "~/utils/reusefunctions";
import type { bookDetailType } from "~/utils/interfaces";
import { Link, useLocation } from "react-router";

interface bookDetailProp {
    bookOverview: bookDetailType;
}

const BookCard = ({ bookOverview }: bookDetailProp) => {

    const location = useLocation();
    const parsedTitle = toBookSlug(bookOverview.titleen);

    return (
        <Link to={`/bookshelf/${bookOverview.id}/${parsedTitle}`} state={{ from: `${location.pathname}${location.search}` }}>
            <div className="flex overflow-hidden bg-connect rounded-xl cursor-pointer shadow-inner shadow-light-100/20">
                <img className="rounded-xl object-scale-down max-h-42 sm:max-h-56" onError={handleImageError} src={bookOverview.cover} alt={`Cover of the book ${bookOverview.titleen}`} />
                <div className="flex grow flex-col justify-center items-center gap-4 sm:gap-8 p-2 sm:p-4">
                    <div className="flex flex-col   items-center gap-1">
                        <div className="text-subtitle text-tiny"> TITLE </div>
                        <div className="text-review text-center text-xs sm:text-sm font-bold"> {bookOverview.titleen} </div>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <div className="text-subtitle text-tiny"> AUTHOR </div>
                        <div className="text-review text-center text-xs sm:text-sm"> {bookOverview.author} </div>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <div className="text-subtitle text-tiny"> GENRE </div>
                        <div className="text-review text-center text-xs sm:text-sm"> {bookOverview.genre} </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default BookCard;