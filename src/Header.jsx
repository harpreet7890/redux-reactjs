import Cart from "./Cart"
import { Link } from "react-router-dom"
const Header = () => {
  return (
    <>
   
    <header>
      <div className="logo">MyShop</div>
      <nav>
        <ul>
          <li> <Link to={"/"}> Home</Link> </li>
        
        </ul>
      </nav>
       <Cart />
    </header>
    </>
  )
}

export default Header;