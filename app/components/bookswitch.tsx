import type { Dispatch, SetStateAction } from "react"

interface LangSwitchProps {
    isJPChecked : boolean
    onLangSwitch: (checked: boolean) => void;
}

const BookSwitch = ({ isJPChecked, onLangSwitch } : LangSwitchProps) => {

    const handleOnChange = () => {
        onLangSwitch(!isJPChecked)
    }

    return (
        <div className='flex justify-center mt-1'>
            <label className="w-3/4 sm:w-1/2 relative cursor-pointer">
                <input type="checkbox" checked={!isJPChecked} onChange={handleOnChange} className="sr-only peer"/>
                <div className="flex items-center justify-between pl-5 sm:pl-8 pr-4 sm:pr-8 w-full h-9 bg-stone-500 peer-checked:bg-stone-600 rounded-full transition-all duration-300 relative text-white font-semibold">
                    <span className="peer-checked:text-white text-xs sm:text-base z-10">和書感想文</span>
                    <span className="peer-checked:text-white text-xs sm:text-base z-10">Read in EN</span>
                </div>
                <div className="absolute left-1 top-1 z-0 w-1/2 h-7 border-x-3 border-white rounded-full peer-checked:translate-x-14/15 transition-transform duration-300"></div>
            </label>
        </div>
    )
}

export default BookSwitch