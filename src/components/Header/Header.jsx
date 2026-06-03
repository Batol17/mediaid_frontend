import { useState } from "react"
import { User } from "lucide-react"
import { SearchIcon } from "../icons/CustomIcons"
import user from "../../assets/images/user.png"
export default function Header() {
  const [searchValue, setSearchValue] = useState("")

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between gap-4">
      {/* Search Bar */}
      <div className="flex-1 max-w-2xl">
        <div className="relative">
          <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#003366]" />
          <input
            type="text"
            placeholder="أدخل كلمة البحث"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full pr-10 pl-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-transparent transition-all shadow-sm"
          />
        </div>
      </div>

      {/* User Info */}
      <div className="flex items-center gap-2">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-sm">
           <img src={user} alt="" className="rounded-full w-100 h-100" />
        </div>
        <div className="text-right">
          <p className="text-md font-semibold text-gray-800 m-0">فادي_66</p>
          {/* <p className="text-xs text-gray-400 m-0">صيدلي</p> */}
        </div>
       
      </div>
    </header>
  )
}
