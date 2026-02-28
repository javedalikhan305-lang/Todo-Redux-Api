import Navbar from "./componnents/Navbar"
import Form  from "./componnents/Form"
import ListGroup from "./ListGroup"
import Footer from "./componnents/Footer"
import { useSelector } from "react-redux"


const App = () => {
  
  const {theme} = useSelector((state) => state.theme)

  return(
    <>
     <Navbar />

    <div className= { `${theme ? ' p-12 bg-white' : " p-12 bg-gray-500"}`}>
  
      <Form />

     <ListGroup/>
    </div>

     <Footer />
    </>
  )
}


export default App