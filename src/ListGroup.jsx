import { useDispatch, useSelector } from "react-redux"
import ListItem from "./componnents/ListItem"
import { useEffect } from "react"
import { clerAll, getTodos } from "./features/todo/todoSlice"


const ListGroup = () => {
const dispatch = useDispatch()
const {todos , isLoading , isError ,} = useSelector((state) => state.todo)


useEffect(()=> {
  dispatch(getTodos())
},[])


if(isError){
  return(
    <h1 className="text-center text-2xl text-red-500 my-5">Somthing Went Wrong .</h1>
  )
}

if(isLoading){
  return(
    <h1 className="text-center text-2xl my-5 text-gray-600">Loading. . .</h1>
  )
}


if(todos.length ===0 ){
  return(
    <h1 className="text-center text-2xl my-5 text-gray-600">No Todo Yet. . .</h1>
  )
}

    return(  
      <>
      <button onClick={() => dispatch(clerAll())} className="text-white p-2 font-bold rounded my-2 bg-red-500 hover:bg-red-300 ">Clear All Todos</button>
        
         <ul className="my-4">

      {
        todos.map(todo =>  <ListItem  key={todo._id} todo={todo}/> )
      }
                  
     </ul> 
     </>
    )
}


export default ListGroup






    







