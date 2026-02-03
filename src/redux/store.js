import { configureStore } from "@reduxjs/toolkit";
import CartReducer from './slice'
import productsReducer from './ProductSlice'
const store = configureStore({
    reducer: {
        Cart: CartReducer,
        products: productsReducer
    }
})

export default store;