import { configureStore } from "@reduxjs/toolkit";
import todo from "./todo/todoSlice"
import changeTheme from "./theme/themeSlice";



const store = configureStore({
    reducer : {
        todo : todo,
        theme: changeTheme 
    }
})

export default store      