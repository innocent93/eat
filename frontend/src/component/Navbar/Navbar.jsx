/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */


import React, { useContext, useState } from 'react'
import {assets} from '../../assets/assets.js'
import './Navbar.css'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext.jsx'


const Navbar = ({setShowLogin}) => {

  const { getTotalCartAmount,token,setToken } = useContext(StoreContext);
  const [menu, setMenu] = useState("home")
  
  const navigate = useNavigate();

  const logout =  () => {
    localStorage.removeItem("token")
    setToken("")
    navigate("/")
}

  return (
    <div className="navbar">
     <Link to='/'> <img src={assets.buj_logo} alt="" className="logo" /></Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          home
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("menu")}
          className={menu === "menu" ? "active" : ""}
        >
          menu{" "}
        </a>
        <a
          href="#app-download"
          onClick={() => setMenu("mobile-app")}
          className={menu === "mobile-app" ? "active" : ""}
        >
          mobile-app
        </a>
        <Link to='/Contact'
          href="footer"
          onClick={() => setMenu("contact us")}
          className={menu === "contact us" ? "active" : ""}
        >
          contact us
        </Link>

        
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="search icon" />
        <div className="navbar-search-icon">
          <Link to='/cart'>
            <img src={assets.circle2} alt="search_icon" />
          </Link>
          <div className={getTotalCartAmount()===0 ? "" : "dot"}>.</div>
        </div>
        {!token ? <button onClick={() => setShowLogin(true)}>Sign In</button> :
          <div className='navbar-profile'>
            <img src={assets.buj_logo} alt="" />
            <ul className="nav-profile-dropdown">
              <li><img src={assets.buj_logo} alt="" /><p>Orders</p></li>
              <hr />
              <li onClick={logout}><img src={assets.buj_logo} alt="" /><p>Logout</p></li>
            </ul>
            </div>
          }
        
        {/* <button>Sign Out</button> */}
      </div>
    </div>
  );
}

export default Navbar
