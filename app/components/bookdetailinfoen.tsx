import { Link, useLocation } from "react-router";
import type { bookDetailType } from "~/utils/interfaces";
import { handleImageError } from "~/utils/handlefallback";
import ReviewSpoiler from "./reviewspoiler";

interface backNavState {
    from?: string;
}

const BookDetailInfoEn = ({ bookDetail }: { bookDetail: bookDetailType }) => {

    const location = useLocation();
    const currentState = location.state as backNavState | null;
    const backToLink = currentState?.from ?? "/bookshelf";

    const parsedReview = bookDetail.reviewtext.split('\n');

    return (
        <main className="min-h-screen relative bg-parchment bg-cover bg-center text-review">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-10 sm:px-8 sm:py-14">
                <header className="relative flex w-full items-center justify-center">
                    <Link
                        to={backToLink}
                        aria-label="Go back to Gallery"
                        className="absolute left-0 inline-flex items-center gap-2 rounded-full p-2 transition hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-600"
                    >
                        <img className="h-5 w-5 sm:h-6 sm:w-6" src="/back.svg" alt="" />
                        <span className="hidden text-sm font-medium sm:inline">Gallery</span>
                    </Link>

                    <h1 className="max-w-3xl px-10 text-center font-homet text-2xl font-bold tracking-tight sm:text-4xl">
                        {bookDetail.titleen}
                    </h1>
                </header>
                <section className="flex w-full flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center">
                    <div className="flex w-full shrink-0 justify-center lg:sticky lg:top-8 lg:w-72">
                        <img
                            className="max-h-64 w-auto rounded-2xl object-contain shadow-md sm:max-h-96"
                            onError={handleImageError}
                            src={bookDetail.cover}
                            alt={`Cover of the book ${bookDetail.titleen}`}
                        />
                    </div>

                    <article className="w-full max-w-prose rounded-3xl border border-slate-500/30 bg-white/40 p-6 backdrop-blur-[2px] sm:p-8">
                        <h2 className="mb-4 text-center font-homet text-xl font-bold tracking-tight sm:text-2xl">
                            Introduction
                        </h2>
                        <div className="space-y-4 font-en-review text-sm leading-relaxed sm:text-base sm:leading-7">
                            {parsedReview.map((p, index) => (
                                <p key={index}>{p}</p>
                            ))}
                        </div>
                    </article>
                </section>

                <section className="w-full max-w-4xl">
                    <ReviewSpoiler
                        originalLang={bookDetail.originallang}
                        spoilerText={bookDetail.reviewtextdetail}
                    />
                </section>
            </div>
        </main>
    )
}

export default BookDetailInfoEn