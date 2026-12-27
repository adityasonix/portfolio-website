import { useState, useRef, useEffect } from "react"
import type { Dispatch, SetStateAction } from "react";

type ActiveControl = "none" | "sort" | "search";

interface SortSwitchProps {
    sortByName: boolean;
    onSortSwitch: (checked: boolean) => void;
    searchQuery: string;
    setSearchQuery: Dispatch<SetStateAction<string>>;
}

const BookSearchSortSwitch = ({ sortByName, onSortSwitch, searchQuery, setSearchQuery }: SortSwitchProps) => {

    const [activeControl, setActiveControl] = useState<ActiveControl>("none");
    const searchInputRef = useRef<HTMLInputElement>(null);

    const isSortOpen = activeControl === "sort";
    const isSearchOpen = activeControl === "search";

    useEffect(() => {
        if (isSearchOpen) {
            searchInputRef.current?.focus();
        }
    }, [isSearchOpen]);

    return (
        <div className='flex items-center justify-center gap-2 mt-1'>
            {!isSortOpen && (
                <button
                    type="button"
                    onClick={() => setActiveControl("sort")}
                    aria-expanded={false}
                    aria-controls="sort-options-panel"
                    aria-label="Open sort options"
                    className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 aspect-square border-1 p-1 rounded-full cursor-pointer transition-opacity duration-200"
                >
                    <img className="w-full h-full object-contain" src="/sorticon.svg" alt="" />
                </button>
            )}

            <div
                id="sort-options-panel"
                aria-hidden={!isSortOpen}
                className={`inline-flex items-center justify-center h-7 sm:h-8 rounded-full text-stone-600 font-normal overflow-hidden transition-all duration-200 ease-out ${isSortOpen
                    ? "w-32 sm:w-36 px-2 border opacity-100"
                    : "w-0 px-0 border-0 opacity-0 pointer-events-none"
                    }`}
            >
                <button
                    type="button"
                    tabIndex={isSortOpen ? 0 : -1}
                    onClick={() => onSortSwitch(true)}
                    className={`flex-1 text-xs sm:text-sm rounded-full py-0.5 cursor-pointer ${sortByName ? "font-semibold underline text-stone-900" : "text-stone-500"
                        }`}
                >
                    A-Z
                </button>
                <span className="text-stone-400 text-xs">/</span>
                <button
                    type="button"
                    tabIndex={isSortOpen ? 0 : -1}
                    onClick={() => onSortSwitch(false)}
                    className={`flex-1 text-xs sm:text-sm rounded-full py-0.5 cursor-pointer ${!sortByName ? "font-semibold underline text-stone-900" : "text-stone-500"
                        }`}
                >
                    Recent
                </button>
            </div>

            {!isSearchOpen && (
                <button
                    type="button"
                    onClick={() => setActiveControl("search")}
                    aria-expanded={false}
                    aria-controls="search-bar-panel"
                    aria-label="Open search bar"
                    className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 aspect-square border-1 p-1 rounded-full cursor-pointer transition-opacity duration-200"
                >
                    <img className="w-full h-full object-contain" src="/searchicon.svg" alt="" />
                    {searchQuery.trim().length > 0 && ( // active search indicator dot
                        <span
                            aria-hidden="true"
                            className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-indicator"
                        />
                    )}
                </button>
            )}

            <div
                id="search-bar-panel"
                aria-hidden={!isSearchOpen}
                className={`inline-flex items-center h-7 sm:h-8 rounded-full text-stone-600 font-normal overflow-hidden transition-all duration-200 ease-out 
                    ${isSearchOpen
                        ? "w-28 sm:w-36 px-3 border-1 opacity-100"
                        : "w-0 px-0 border-0 opacity-0 pointer-events-none"
                    }`}
            >
                <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    aria-label="Search books"
                    tabIndex={isSearchOpen ? 0 : -1}
                    className="w-full bg-transparent text-xs sm:text-sm leading-none focus:outline-none"
                />
                {/* {searchQuery && ( // [+] quick clear button when query is non-empty
                    <button
                        type="button"
                        tabIndex={isSearchOpen ? 0 : -1}
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search query"
                        className="ml-1 text-xs text-stone-500 hover:text-stone-800 cursor-pointer"
                    >
                        ×
                    </button>
                )} */}
            </div>
        </div>
    )
}

export default BookSearchSortSwitch