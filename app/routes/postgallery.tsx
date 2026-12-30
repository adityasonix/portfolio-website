import type { Route } from "./+types/postgallery";
import type { bookDetailType, LanguageKey } from "~/utils/interfaces";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { compareByTitleEn, compareByDateAdded } from "~/utils/reusefunctions";
import BookCard from "~/components/bookcard";
import BookLangSwitch from "~/components/booklangswitch";
import BookSearchSortSwitch from "~/components/booksearchsortswitch";
import ClickPopup from "~/components/clickpopup";
import BackToHome from "~/components/backtohome";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Aditya | Book Gallery" },
    ];
}

const API_BASE_URL = 'https://api.adityareads.com';

export const loader = async () => {
    const response = await fetch(`${API_BASE_URL}/api/posts`);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    const data = await response.json();
    return data || [];
}

const VALID_LANGS: LanguageKey[] = ["jp", "en", "hi"];

function isLanguageKey(value: string | null): value is LanguageKey {
    return value !== null && VALID_LANGS.includes(value as LanguageKey);
}

const PostGallery = ({ loaderData }: Route.ComponentProps) => {

    const allBooks = loaderData as bookDetailType[];

    const [searchParams, setSearchParams] = useSearchParams();
    const paramLangValue = searchParams.get("lang");
    const selectedLang: LanguageKey = isLanguageKey(paramLangValue) ? paramLangValue : "jp";

    const isSortName = searchParams.get("sort") === "a-z";

    const [searchQuery, setSearchQuery] = useState("");

    const visibleBooks: bookDetailType[] = useMemo(() => {

        const filterQuery = searchQuery.trim().toLowerCase();
        const langBooks = allBooks.filter(book => book.originallang.toLowerCase() === selectedLang);
        const orderedBooks = isSortName ? [...langBooks].sort(compareByTitleEn) : [...langBooks].sort(compareByDateAdded);

        if (!filterQuery) return orderedBooks;

        return orderedBooks.filter((book) => book.titleen.toLowerCase().includes(filterQuery));
    },
        [allBooks, selectedLang, isSortName, searchQuery]
    );

    const handleLangSwitchParam = (nextLang: LanguageKey) => {
        setSearchParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                next.set("lang", nextLang);
                return next;
            },
            { replace: true }
        )
    }

    const handleSortSwitchParam = (checked: boolean) => {
        setSearchParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                if (checked) {
                    next.set("sort", "a-z");
                } else {
                    next.set("sort", "date-added");
                }
                return next;
            },
            { replace: true }
        )
    }

    return (
        <main className='min-h-screen relative bg-parchment bg-cover bg-center'>
            <div className="relative flex flex-col justify-center items-center gap-4 py-12">
                <div className="flex flex-col gap-2">
                    <h1 className='mx-auto text-center text-review text-4xl font-homet tracking-[-1%] sm:text-7xl'>Shōsetsu Shelf</h1>
                    <BackToHome />
                    <BookLangSwitch selectedLang={selectedLang} onLangSwitch={handleLangSwitchParam} />
                    <BookSearchSortSwitch sortByName={isSortName} onSortSwitch={handleSortSwitchParam} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                </div>
                <ClickPopup />
                {visibleBooks.length > 0 ? (
                    <div className="overflow-auto grid grid-cols-1 sm:grid-cols-2 gap-y-4 sm:gap-y-6 sm:gap-x-12 items-center px-12 sm:px-36">
                        {visibleBooks.map((bookOverview: bookDetailType) => (
                            <BookCard key={bookOverview.id} bookOverview={bookOverview} />
                        ))}
                    </div>
                ) : (
                    <p className="py-12 px-6 text-center font-en-review text-review/80 text-base sm:text-lg">
                        Nothing to see here yet!
                    </p>
                )}
            </div>
        </main>
    )
}

export default PostGallery;