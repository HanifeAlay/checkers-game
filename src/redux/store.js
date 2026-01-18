import { configureStore } from "@reduxjs/toolkit";
import checkersReducer from '../features/checkersSlice'

export const store = configureStore ({
    reducer: {
        checkers: checkersReducer,
    },
});