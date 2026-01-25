import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: [], //multipule products
  },
  reducers: {
    //action object..
    //action will accept 2 argument
    //state,action
    //state ---> initailState -->cart
    //action -->2 param 1) type 2) payload : object

    addToCart: (state, action) => {
      console.log("state...", state.cart);
      console.log("action", action);
      
        //business logic
        state.cart.push(action.payload) //product object
    },
    removeFromCart:(state,action)=>{
      //logic
      //hint use filter. compare id..
    }
  },
});
//2 things will export
export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
