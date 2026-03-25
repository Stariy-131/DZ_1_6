import { configureStore } from "@reduxjs/toolkit"
import ColorSlice from "./BlockTwoSlice.js"

export const store = configureStore({
    reducer: {
        ColorSlice
    }
})