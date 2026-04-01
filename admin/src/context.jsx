/* eslint-disable no-undef */
/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
import { useState,createContext,  } from "react";

const GlobalContext = createContext();

export const useGlobalContext = () => useContext(GlobalContext)
//create the actual state value
const [name,setName] = useState('peter')
const AppContext = (children) => {
    return <GlobalContext.Provider value={{name,setName}}>
{children}
    </GlobalContext.Provider>
}

export default AppContext;