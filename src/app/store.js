import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { productsApi } from "./service/dummyData.js";
import counterSlice from "../app/features/counter/counterSlice.js";

// Configure the Redux store
// Lists all the slices that will be used in the application
export const store = configureStore({
    reducer: {
        counter: counterSlice,
        [productsApi.reducerPath]: productsApi.reducer,
    },
    // Adding the productsApi middleware to the store
    // This allows the store to handle async requests and caching from the productsApi service
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(productsApi.middleware),
});

setupListeners(store.dispatch);