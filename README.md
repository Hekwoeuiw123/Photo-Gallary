# Photo Gallery Web Application

This project is a responsive Photo Gallery web application built using React, Vite, and Tailwind CSS. The application fetches images from the Picsum Photos public API, displays them in a responsive grid layout, allows users to search photos by author name in real time, and supports marking photos as favourites.

The favourites feature is implemented using the `useReducer` hook and persists across page refreshes using `localStorage`. The project also demonstrates the use of performance optimization techniques such as `useMemo`, `useCallback`, and `React.memo`, along with separation of data-fetching logic using a custom React hook.

This project was developed as part of a Frontend Internship pre-screening assignment.

---

## Features

- Fetches 30 photos from the Picsum Photos public API
- Displays photos in a responsive grid layout
- Real-time search filtering by author name
- Ability to mark and unmark photos as favourites
- Favourites persist across page refreshes using `localStorage`
- Loading and error states for API requests
- Performance optimizations using React hooks

---

## Tech Stack

- React (Functional Components and Hooks)
- Vite
- Tailwind CSS
- JavaScript (ES6+)
- Picsum Photos API

---

## React Concepts Used

This project demonstrates several important React concepts:

- Custom Hooks (`useFetchPhotos`)
- State management using `useReducer`
- Performance optimization using `useMemo` and `useCallback`
- Component memoization using `React.memo`
- Local storage persistence
- Separation of UI and data logic

---

## API Used

The application fetches images from the Picsum Photos API.

Endpoint used: https://picsum.photos/v2/list?limit=30

---

## Performance Optimizations

The following React optimization techniques were used:

- `useMemo` to memoize the filtered photo list and avoid unnecessary computations.
- `useCallback` to memoize event handler functions.
- `React.memo` to prevent unnecessary re-rendering of presentational components.

These optimizations help maintain efficient rendering when displaying multiple images.

---

## Possible Improvements

Some additional features that could be implemented in the future include:

- Pagination or infinite scrolling for loading more photos
- Image preview modal
- Can use Debouncing in SearchBar
- Improved accessibility support
- Enhanced filtering options

These features were intentionally not included to keep the implementation aligned with the assignment requirements.

---

## Author

Developed as part of a Frontend React Internship assignment.