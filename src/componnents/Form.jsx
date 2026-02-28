import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo, updateTodo } from "../features/todo/todoSlice"
const Form = () =>{

const {edit} = useSelector(state => state.todo)

    const dispatch = useDispatch()

const [title , setTitle] = useState("")
const [description , setDescription] = useState("")

const handleSubmit = (e) => {
    e.preventDefault(),
   
!edit.isEdit ? 
  dispatch(addTodo({title , description})) :
  dispatch(updateTodo({_id : edit.todo._id , title , description}))

    setTitle("")
    setDescription("")
}

useEffect(() => {
setTitle(edit.todo.title,)
setDescription(edit.todo.description)
},[edit])
    return(
        <>

     <form onSubmit={handleSubmit} className="  border border-gray-300 p-6">
      <input value={title} onChange={(e) => setTitle(e.target.value)} type="text"placeholder="Enter Todo" className=" border border-gray-500 w-full my-4 p-2" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-400 p-2" placeholder="Discription" ></textarea>
      <button type="submit" className="mb-2 rounded bg-blue-900 hover:bg-blue-600 font-bold text-white p-2 w-full cursor-pointer">Save</button>
     </form>

     </>
    )
}

export default Form 