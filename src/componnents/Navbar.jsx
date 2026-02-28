import { useDispatch, useSelector } from "react-redux"
import Logo from "../assets/react.svg"
import { changeTheme } from "../features/theme/themeSlice"


const Navbar = () =>{
         
    const dispatch = useDispatch()

    const  theme = useSelector((state) => state.theme)

    return(
         <nav className="bg-black py-2 px-12 flex justify-between ">
<div className="flex items-center  ">
        <img src={Logo} alt="react.svg" />
      <h1 className= "mx-2 text-white text-lg font-bold ">Todo-Redux Crud-Api</h1>
</div>

<button onClick={() => dispatch(changeTheme())}  className="font-bold cursor-pointer bg-white p-2 rounded italic ">ChangeTheme</button>
    </nav>
    )
}
export default Navbar