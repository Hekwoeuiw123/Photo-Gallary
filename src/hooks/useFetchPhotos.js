import { useEffect, useState } from "react"

export const useFetchPhotos = () => {
    const [photos, setPhotos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchPhotos = async () => {
            try {
                const res = await fetch('https://picsum.photos/v2/list?limit=30');
                if (!res.ok) throw new Error('Failed to fetch photos');
                const data = await res.json()
                setPhotos(data)

            } catch (error) {
                setError(error.message || 'Failed to fetch photos. Please try again')
            }
            finally {
                setLoading(false)
            }
        }
        fetchPhotos()
    }, [])

    return {photos , loading , error}
}