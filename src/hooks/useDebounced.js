//   function searchEvent(query) {
//     console.log("Searching...", query);
//   }

import { useEffect, useState } from "react";

// function debounce(fn, delay) {
//     let timer;
//     return function abc(...args) {
//       //rest
//       clearTimeout(timer);
//       timer = setTimeout(() => {
//         fn(...args); //spread
//       }, delay);
//     };
//   }
//   const debouncedSearch = debounce(searchEvent, 350);
//   debouncedSearch("r");
//   debouncedSearch("re");
//   debouncedSearch("rea");
//   debouncedSearch("reac");
//   debouncedSearch("react");

//   searchQuery("re")
//   searchQuery("rea")
//   searchQuery("reac")
//   searchQuery("react")


export function useDebounce(value, delay = 350) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value)
        }, delay);

        return () => {
            clearTimeout(timer);
        };
    }, [value, delay])
    return debouncedValue;
}