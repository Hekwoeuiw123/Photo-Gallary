import React from 'react'

const PhotoCard = ({ photo, onToggle, isFavourite }) => {
    // console.log("PhotoCard render", photo.id)

    return (
        <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:scale-[1.05]  transition-all bg-white">
            <img
                src={photo.download_url}
                alt={photo.author}
                className="w-full h-48 object-cover"
                loading="lazy"
            />
            <div className="p-4 flex justify-between items-center">
                <p className="font-medium text-gray-700 truncate mr-2">{photo.author}</p>
                <button
                    onClick={() => onToggle(photo.id)}
                    className={`text-2xl rounded-full cursor-pointer border-2 border-red-200 transition-colors hover:bg-red-200 ${isFavourite ? 'text-red-500' : 'text-gray-300 '}`}
                >
                    {isFavourite ? '❣️' : '🤍'}
                </button>
            </div>
        </div>
    )
}

export default React.memo(PhotoCard)