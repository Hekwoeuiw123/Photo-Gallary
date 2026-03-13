export const getLocalStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch (error) {
    console.error("Error reading localStorage", error)
    return []
  }
}

export const setLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, (value));
  } catch (error) {
    console.error("Error writing to localStorage", error)
  }
}