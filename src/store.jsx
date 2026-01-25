import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./redux/CartSlice" //default export..
import contentReducer from "./redux/ContentSlice"
// export const store = configureStore({
//   reducer: {
//     cart:cartReducer,
//     content:contentReducer
//   },
// });

import { combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage"; // defaults to localStorage
import { persistReducer } from "redux-persist";
import persistStore from "redux-persist/es/persistStore";

const persistConfig = {
  key:"root",
  storage,
  whitelist:["cart","content"]
}
const rootReducer = combineReducers({
       cart:cartReducer,
       content:contentReducer
})

const per = persistReducer(persistConfig,rootReducer)

export const store = configureStore({
  reducer:per
})

export const persistor = persistStore(store)