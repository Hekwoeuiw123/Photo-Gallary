import { getLocalStorage, setLocalStorage } from "../utils/Storage"

const STORAGE_KEY = 'celebrare_favs'
export const initialState = getLocalStorage(STORAGE_KEY)
export function favouritesReducer(state, action) {
    let newState
    switch (action.type) {
        case 'TOGGLE_FAVOURITE':
            const isExist = state.includes(action.payload)
            if (isExist) {
                newState = state.filter(id => id !== action.payload)
            } else {
                newState = [...state, action.payload]
            }
            setLocalStorage(STORAGE_KEY, JSON.stringify(newState))
            return newState
        default:
            return state
    }
}