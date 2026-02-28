import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    theme : true
}

const themeSlice = createSlice({
    name : "theme",
    initialState,
    reducers: { 
        changeTheme : (state , action) => {
            return{
                ...state ,
                theme : state.theme ? false : true
            }
        }
    }
})
export const {changeTheme} = themeSlice.actions;
export default themeSlice.reducer