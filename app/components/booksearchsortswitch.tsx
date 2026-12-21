import { useState } from "react"
import type { Dispatch, SetStateAction } from "react";

interface SortSwitchProps {
    sortByName: boolean;
    onSortSwitch: (checked: boolean) => void;
    searchQuery: string;
    setSearchQuery: Dispatch<SetStateAction<string>>;
}

const BookSearchSortSwitch = ({ sortByName, onSortSwitch, searchQuery, setSearchQuery }: SortSwitchProps) => {

    const [activeControl, setActiveControl] = useState("none");
    const isSortOpen = activeControl === "sort";
    const isSearchOpen = activeControl === "search";

    const handleOnChange = () => {
        onSortSwitch(!sortByName)
    }

    return (
        <div className='flex justify-center gap-2 mt-1'>
            {!isSortOpen && (
                <button
                    type="button"
                    onClick={() => setActiveControl("sort")}
                    aria-expanded={false}
                    aria-controls="sort-options-panel"
                    aria-label="Open sort options"
                    className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 aspect-square border-1 p-1 rounded-full cursor-pointer transition-opacity duration-200"
                >
                    <img className="w-full h-full object-contain" src="/sorticon.svg" alt="Sort Books" />
                </button>
            )}

            <div
                id="sort-options-panel"
                aria-hidden={!isSortOpen}
                className={`inline-flex items-center justify-center h-7 sm:h-8 rounded-full text-stone-600 font-normal overflow-hidden transition-all duration-200 ease-out ${isSortOpen
                    ? "w-28 sm:w-36 px-3 border-1 opacity-100"
                    : "w-0 px-0 border-0 opacity-0 pointer-events-none"
                    }`}
            >
                <label className="flex items-center justify-center cursor-pointer">
                    <input type="checkbox" checked={!sortByName} onChange={handleOnChange} className="sr-only" />
                    <span className="flex items-center gap-1.5 text-xs sm:text-sm leading-none whitespace-nowrap">
                        <span className={sortByName ? "underline font-semibold" : ""}>A-Z</span>
                        <span className="font-bold">/</span>
                        <span className={!sortByName ? "underline font-semibold" : ""}>Recent</span>
                    </span>
                </label>
            </div>

            {!isSearchOpen && (
                <button
                    type="button"
                    onClick={() => setActiveControl("search")}
                    aria-expanded={false}
                    aria-controls="search-bar-panel"
                    aria-label="Open search bar"
                    className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 aspect-square border-1 p-1 rounded-full cursor-pointer transition-opacity duration-200"
                >
                    <img className="w-full h-full object-contain" src="/searchicon.svg" alt="Search Books" />
                </button>
            )}

            <div
                id="search-bar-panel"
                aria-hidden={!isSearchOpen}
                className={`inline-flex items-center h-7 sm:h-8 rounded-full text-stone-600 font-normal overflow-hidden transition-all duration-200 ease-out ${isSearchOpen
                        ? "w-28 sm:w-36 px-3 border-1 opacity-100"
                        : "w-0 px-0 border-0 opacity-0 pointer-events-none"
                    }`}
            >
                <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    aria-label="Search books"
                    tabIndex={isSearchOpen ? 0 : -1}
                    className="w-full bg-transparent text-xs sm:text-sm leading-none focus:outline-none"
                />
            </div>
        </div>
    )
}

export default BookSearchSortSwitch