

// import { configureStore } from "@reduxjs/toolkit";
// import todoReducer from "./slice/todo";


import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./cartSlice";
import productSlice from "./productSlice";


const store = configureStore({
    reducer:{
        cart: cartSlice,
        product: productSlice
    }
})
export default store;


// const store = configureStore({
//     reducer:{
//       todo: todoReducer,
//     },
// })
// export default store;