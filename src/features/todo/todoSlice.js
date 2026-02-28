import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axios from "axios";

const initialState = {
    todos: [],
    edit: { todo: {}, isEdit: false },
    isLoading : false,
    isSuccess : false,
    isError : false
}

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
      editTodo : (state , action) => {
        return{
          ...state,
          edit : {todo : action.payload , isEdit : true}
        }
      },
      remove : (state , action) => {
        return{
          ...state ,
          todos : state.todos.filter(todo => todo._id !== action.payload)
        }
      },
      clerAll : (state , action ) => {
        return{
          ...state , 
          todos : []
        }
      }
    },
    extraReducers :(builder) => {
      builder
      .addCase(getTodos.pending , (state , action) => {
        state.isLoading = true 
        state.isSuccess = false
        state.isError = false
      })  
       .addCase(getTodos.fulfilled , (state , action) => {
        state.isLoading = false 
        state.isSuccess = true
        state.todos = action.payload
        state.isError = false
      })  
       .addCase(getTodos.rejected , (state , action) => {
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
      })  
           .addCase(addTodo.pending , (state , action) => {
        state.isLoading = true 
        state.isSuccess = false
        state.isError = false
      })  
       .addCase(addTodo.fulfilled , (state , action) => {
        state.isLoading = false 
        state.isSuccess = true
      state.todos = [action.payload , ...state.todos]
        state.isError = false
      })  
       .addCase(addTodo.rejected , (state , action) => {
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
      })  
           .addCase(updateTodo.pending , (state , action) => {
        state.isLoading = true 
        state.isSuccess = false
        state.isError = false
      })  
       .addCase(updateTodo.fulfilled , (state , action) => {
        state.isLoading = false 
        state.isSuccess = true
      state.todos = state.todos.map(todo => (todo._id === action.payload._id ? action.payload : todo))
        state.isError = false
      })  
       .addCase(updateTodo.rejected , (state , action) => {
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
      })  

        .addCase(removeTodo.pending , (state , action) => {
        state.isLoading = true 
        state.isSuccess = false
        state.isError = false
      })  
       .addCase(removeTodo.fulfilled , (state , action) => {
        state.isLoading = false 
        state.isSuccess = true
        state.isError = false
      })  
       .addCase(removeTodo.rejected , (state , action) => {
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
      })  
    }
})

export const {editTodo , remove , clerAll } = todoSlice.actions

export default todoSlice.reducer




// GET TODOS 
 export const getTodos = createAsyncThunk("FETCHING_TODOS" , async() => {
  const response = await axios.get('/api/todo', )
  return response.data
})

// add TODO
 export const addTodo = createAsyncThunk("ADDING_TODOS" , async(formData) => {
  const response = await axios.post('/api/todo',formData)
  // console.log(response)
  return response.data
})

// UPDATE TODO
 export const updateTodo = createAsyncThunk("UPDATING_TODOS" , async(formData) => {
  const response = await axios.put('/api/todo/' + formData._id, formData)
  // console.log(response.data)
  return response.data
})

// REMOVE TODO
 export const removeTodo = createAsyncThunk("REMOVE_TODOS" , async(_id) => {
  const response = await axios.delete('/api/todo/' + _id,)
  // console.log(response.data)
  return response.data
})

