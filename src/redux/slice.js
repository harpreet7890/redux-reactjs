import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    item:localStorage.getItem('cart')? JSON.parse(localStorage.getItem('cart')):[]
}


  const Cart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state,action) => {
    
      console.log(action.payload);
      state.item.push(action.payload)
      localStorage.setItem('cart',JSON.stringify(state.item))
    },
     removeItem: (state,action) => {
        const cartData=state.item.filter(item => item.id!=action.payload.id)
        state.item=cartData
        localStorage.setItem('cart',JSON.stringify(cartData));
    },
     clearAllItem: (state) => {
      state.item =[];
    },
  },
});

export const { addItem,removeItem,clearAllItem } = Cart.actions;
export default Cart.reducer;
