import React, { useCallback, useMemo, useReducer, useState } from 'react'
import { useFetchPhotos } from '../hooks/useFetchPhotos'
import SearchBar from '../components/SearchBar'
import PhotoGrid from '../components/PhotoGrid'
import { favouritesReducer, initialState } from '../reducers/favouriteReducer'
import Spinner from '../components/Spinner'

const Gallary = () => {
    const { photos, loading, error } = useFetchPhotos()
    const [searchQuery, setSearchQuery] = useState("")
    const [favourites, dispatch] = useReducer(favouritesReducer, initialState)

    const handleSearchBar = useCallback((e) => {
        setSearchQuery(e.target.value)
    }, [])

    const toggleFavourite = useCallback((id) => {
        dispatch({ type: 'TOGGLE_FAVOURITE', payload: id })
    }, [])

    const filteredPhotos = useMemo(() => {
        return photos.filter(photo =>
            photo.author.toLowerCase().includes(searchQuery.toLowerCase())
        )
    }, [photos, searchQuery])

    if (loading) return <Spinner />;
    if (error) return <div className="text-red-500 p-4 bg-red-300 text-center mt-10">{error}</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <SearchBar value={searchQuery} onChange={handleSearchBar} />
                {
                    filteredPhotos.length === 0 ? (
                        <p className="text-center text-gray-500 mt-10">
                            No photos found
                        </p>
                    ) :
                        <PhotoGrid photos={filteredPhotos} onToggle={toggleFavourite} favourites={favourites} />
                }

            </div>
        </div>
    )
}

export default Gallary