import React from 'react'

const Spinner = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600 font-medium">Fetching amazing photos...</p>
        </div>
    )
}

export default Spinner