import React from 'react'
import PhotoCard from './PhotoCard'

const PhotoGrid = ({ photos, favourites, onToggle }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 bg-gray-50 rounded-lg">
            {
                photos.map((photo) => (
                    <PhotoCard
                        key={photo.id}
                        photo={photo}
                        onToggle={onToggle}
                        isFavourite={favourites.includes(photo.id)}
                    />
                ))
            }
        </div>
    )
}

export default React.memo(PhotoGrid)