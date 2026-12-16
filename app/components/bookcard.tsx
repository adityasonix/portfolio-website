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
            <div className="relative flex overflow-hidden bg-connect rounded-xl cursor-pointer shadow-inner shadow-light-100/20">

                {/* {bookOverview.isfavorite === 1 && (
                    <div
                        aria-label="Favorite book"
                        className="absolute top-3 right-3 flex items-center justify-center rounded-full bg-black/60 p-1.5 backdrop-blur-sm"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-4 w-4 text-amber-400"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                )} */}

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