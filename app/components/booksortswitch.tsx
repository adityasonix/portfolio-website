interface SortSwitchProps {
    sortByName : boolean
    onSortSwitch : (checked: boolean) => void;
}

const BookSortSwitch = ({ sortByName, onSortSwitch } : SortSwitchProps) => {

    const handleOnChange = () => {
        onSortSwitch(!sortByName)
    }

    return (
        <div className='flex justify-center mt-1'>
            <label className="w-1/2 sm:w-1/4 relative cursor-pointer">
                <input type="checkbox" checked={!sortByName} onChange={handleOnChange} className="sr-only peer"/>
                <div className="flex items-center justify-around pl-2 pr-1 w-full h-7 border-1 rounded-xl relative text-stone-600 font-normal">
                    <span className={`text-xs sm:text-sm ${sortByName ? "underline font-semibold" : ""}`}>A-Z</span>
                    <span className="text-xs sm:text-sm font-bold">/</span>
                    <span className={`text-xs sm:text-sm ${!sortByName ? "underline font-semibold" : ""}`}>Recent</span>
                </div>
            </label>
        </div>
    )
}

export default BookSortSwitch