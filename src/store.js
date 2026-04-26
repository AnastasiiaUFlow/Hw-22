import { configureStore } from "@reduxjs/toolkit";
import quoteSlice from "./features/quoteSlice";

const store = configureStore({
    reducer:{
        quote: quoteSlice.reducer,
    }
})
export default store