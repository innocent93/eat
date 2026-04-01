/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-undef */

import { useAppContext } from "./Navbar";

// import { useContext } from "react";
// import { NavbarContext } from "./Navbar";




const UserContainer = () => {

  const { user, logout } = useAppContext()
 
  
  return (
    <div>
      {user ? (
        <>
          <p>Hello There, {user?.name?.toUpperCase()}</p>

          <button onClick={logout}>logout</button>
        </>
      ) : (
        <p>please login</p>
      )}
    </div>
  );
}

export default UserContainer