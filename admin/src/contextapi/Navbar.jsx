
import { useState,createContext } from "react"
import Navlink from "./Navlink"
import { useContext } from "react";



export const NavbarContext = createContext()
// console.log(NavbarContext);

//custom hook
export const useAppContext = () => useContext(NavbarContext)
const Navbar = () => {
  // React.createContext()


    const [user, setUser] = useState({ name: 'bob' })
    const logout = () => {
                setUser(null)
  }
  

  return (
    <NavbarContext.Provider value={{user,logout}}>
      <nav className="navbar">
        <h5>CONTEXT API</h5>
     <Navlink/>
      </nav>
    </NavbarContext.Provider>
  );
}

export default Navbar