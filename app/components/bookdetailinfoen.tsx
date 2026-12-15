import { Link, useLocation } from "react-router";
import type { bookDetailType } from "~/utils/interfaces";
import { handleImageError } from "~/utils/handlefallback";
import ReviewSpoiler from "./reviewspoiler";

interface backNavState {
    from ?: string;
}

const BookDetailInfoEn = ({ bookDetail }: { bookDetail: bookDetailType }) => {

    const location = useLocation();
    const currentState = location.state as backNavState | null;
    const backToLink = currentState?.from ?? "/bookshelf";
    
    const parsedReview = bookDetail.reviewtext.split('\n');

    return (
        <main className='min-h-screen relative bg-parchment bg-cover bg-center'>
            <div className="relative flex flex-col justify-center items-center gap-4 py-12">
                <div className="flex flex-col gap-5">
                    <h1 className='mx-auto text-review text-center text-xl font-homet font-bold tracking-[-1%] sm:text-4xl'>{bookDetail.titleen}</h1>
                    <h4 className='flex justify-center mx-auto tracking-[-1%] sm:text-xl'>
                        <Link to={backToLink} aria-label="Go back to Gallery">
                            <img className="max-w-6 sm:max-w-7" src="/back.svg" alt="Go back to Gallery" />
                        </Link>
                    </h4>
                </div>
                <div className="flex overflow-auto flex-col justify-evenly items-center max-w-15/16 sm:max-w-5/6 gap-6">
                    <div className="flex overflow-auto flex-col sm:flex-row justify-evenly items-center max-w-11/12 sm:max-w-5/6 pt-4 gap-4">
                        <div className="flex justify-center w-full">
                            <img className="rounded-xl object-scale-down max-h-42 sm:max-h-100" onError={handleImageError} src={bookDetail.cover} alt={`Cover of the book ${bookDetail.titleen}`} />
                        </div>
                        <div className="flex flex-col items-center gap-3 p-4 max-w-full sm:max-w-3/4 border-slate-500 border-2 rounded-4xl">
                            <h2 className='mx-auto text-review text-center text-lg font-homet font-bold tracking-[-1%] sm:text-3xl'>Introduction</h2>
                            <div className="flex flex-col gap-1 max-w-15/16">
                                {
                                    parsedReview.map((p, index) => (
                                        <div key={index} className="text-review text-sm sm:text-base font-en-review">{p}</div>
                                    ))
                                }
                            </div>
                            {/* <div className="text-zinc-100 text-xs sm:text-sm px-2 border-1 border-orange-300 bg-zinc-900 rounded-lg">
                                <a href={bookDetail.amazon} target="_blank" rel="noopener noreferrer">
                                    Listen on <img className="inline w-5 font-homet pb-px" src="/audible.svg" />
                                </a>
                            </div> */}
                        </div>
                    </div>
                    <ReviewSpoiler originalLang={bookDetail.originallang} spoilerText={bookDetail.reviewtextdetail} />
                </div>
            </div>
        </main>
    )
}

export default BookDetailInfoEn