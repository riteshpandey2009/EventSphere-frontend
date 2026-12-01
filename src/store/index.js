import { configureStore } from "@reduxjs/toolkit";
import favroiteReducer from "./slices/favoriteSlice"
import filterReducer from "./slices/filterSlice"

export const store = configureStore({
    reducer: {
        favroites: favroiteReducer,
        filters: filterReducer
    },
});
