import React from 'react'

const SearchBar = ({ value, onChange }) => {
    return (
        <div className="mb-8 sticky top-4 z-10">
            <div className="relative max-w-md mx-auto">
                <input
                    type="text"
                    placeholder='Search by author name...'
                    value={value}
                    onChange={onChange}
                    className="w-full px-4 py-3 pl-10 pr-4 text-gray-700 bg-white border border-gray-700 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <span className="absolute left-3 top-3.5 text-gray-400">
                    🔍
                </span>
            </div>

        </div>
    )
}

export default React.memo(SearchBar)