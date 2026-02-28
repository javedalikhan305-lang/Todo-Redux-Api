import { useDispatch, useSelector } from "react-redux"
import { editTodo, remove, removeTodo } from "../features/todo/todoSlice"


 const ListItem = ({todo}) =>{
   //  console.log(todos)
  const {isSuccess} = useSelector(state => state.todo) 

    const dispatch = useDispatch()

    const handleRemove = (id)=> {
      dispatch(removeTodo(id))
    
      if(isSuccess){
         dispatch(remove(id))
      }
    }
    

    return(
           <li className="  my-2 relative p-4 border border-gray-400">
        <p className="text-gray-600 test-sm my-4">id : #{todo._id}</p>
        <h1 className="text-2xl font-bold my-4">{todo.title}</h1>
        <h2 className="text-sm font-semibold text-gray-400  my-4">{todo.description}</h2>
         <div className="absolute bottom-3 right-3">
         <button onClick={() => dispatch(editTodo(todo))}  className=" rounded bg-blue-800 hover:bg-blue-600  cursor-pointer p-1.5 px-3 text-sm text-white my-4 mx-0 ">Edit</button>
        <button onClick={() => handleRemove(todo._id) }   className=" rounded bg-red-600 hover:bg-red-500  cursor-pointer p-1.5 text-sm text-white my-4 mx-2">Delete</button>
         </div>
      </li>
    )

 }
 export default ListItem